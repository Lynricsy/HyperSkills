# Spring Security in a Spring Boot application

Verified against: Spring Boot 4.2 / Spring Security 7.2.

## Contents

- [What Security 7 removed](#what-security-7-removed)
- [The filter chain bean](#the-filter-chain-bean)
- [Resource server: validating someone else's JWT](#resource-server-validating-someone-elses-jwt)
- [First-party tokens](#first-party-tokens)
- [Method security](#method-security)
- [Errors from the filter chain](#errors-from-the-filter-chain)
- [CSRF and CORS](#csrf-and-cors)
- [Passwords](#passwords)
- [Old patterns](#old-patterns)

## What Security 7 removed

Spring Boot 4 ships Spring Security 7. These are compile errors, not deprecations:

| Gone | Replacement |
|---|---|
| `WebSecurityConfigurerAdapter` | a `SecurityFilterChain` `@Bean` |
| `authorizeRequests()`, `antMatchers()`, `mvcMatchers()` | `authorizeHttpRequests()`, `requestMatchers()` |
| `.and()` chaining | lambda DSL only |
| `AntPathRequestMatcher`, `MvcRequestMatcher` | `PathPatternRequestMatcher` (what `requestMatchers` uses) |
| `AuthorizationManager#check` | `AuthorizationManager#authorize` |
| `new DaoAuthenticationProvider()` + `setUserDetailsService(…)` | `new DaoAuthenticationProvider(userDetailsService)` |
| OpenSAML 4 support | OpenSAML 5 |

Starter names moved into the security namespace as well:
`spring-boot-starter-oauth2-resource-server` → `spring-boot-starter-security-oauth2-resource-server`,
and the same for `-oauth2-client` and `-oauth2-authorization-server`. The authorization server is
now versioned with Spring Security itself, so any `spring-authorization-server.version` property
override must be deleted.

`AccessDecisionManager` and `AccessDecisionVoter` survive only behind an explicit
`spring-security-access` dependency; they have been deprecated since 5.8 and should become
`AuthorizationManager`. Two older types are deprecated rather than removed, so they still
compile: `@EnableGlobalMethodSecurity` is built on that Access API and fails at startup unless
`spring-security-access` is present (replace it with `@EnableMethodSecurity`), and
`SecurityJackson2Modules` is marked for removal (replace it with `SecurityJacksonModules` on a
Jackson 3 `JsonMapper.Builder`). If a large security configuration must be migrated gradually,
Security 6.5 carries preparation flags for most of the 7.0 behaviour changes — move to 6.5, flip
them, then upgrade.

## The filter chain bean

```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
class ApiSecurity {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .securityMatcher("/api/**")
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/opening-hours").permitAll()
                .requestMatchers("/api/reports/**").hasRole("AUDITOR")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .exceptionHandling(e -> e
                .authenticationEntryPoint(problemDetailEntryPoint())
                .accessDeniedHandler(problemDetailAccessDeniedHandler()))
            .build();
    }
}
```

- Rules are evaluated in declaration order; `anyRequest()` must be last, and a `permitAll()`
  written after a broader rule never runs.
- Use `securityMatcher` to scope a chain when an application has both an API and a browser UI.
  Multiple `SecurityFilterChain` beans are ordered by `@Order`; the first matching chain wins and
  the others are not consulted.
- A custom filter registered as a `@Bean` is also picked up by the servlet container and runs twice.
  Register a `FilterRegistrationBean<MyFilter>` with `setEnabled(false)` to keep it inside the
  security chain only.

## Resource server: validating someone else's JWT

```yaml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://idp.example.com/realms/app
          audiences: https://api.example.com
```

`issuer-uri` makes Spring fetch the provider metadata and validate `iss`; without it a token signed
by any key the JWKS happens to expose is accepted. Add `audiences` so a token minted for a
different API of the same issuer is rejected.

Scopes arrive as authorities prefixed `SCOPE_`, so a scope check is
`hasAuthority("SCOPE_rooms:read")` — `hasRole("rooms:read")` looks for `ROLE_rooms:read` and
always fails. The default `JwtGrantedAuthoritiesConverter` reads the `scope` claim, falling back to
`scp` (Okta, Entra ID). `setAuthoritiesClaimName(...)` replaces that lookup instead of adding to it,
so a converter pointed at a roles claim silently drops every `SCOPE_` authority. Roles that live in
a provider-specific claim are added on top of the default scopes:

```java
@Bean
JwtAuthenticationConverter wardAwareConverter() {
    var scopes = new JwtGrantedAuthoritiesConverter();          // scope / scp -> SCOPE_*
    var converter = new JwtAuthenticationConverter();
    converter.setJwtGrantedAuthoritiesConverter(jwt -> {
        Collection<GrantedAuthority> authorities = new ArrayList<>(scopes.convert(jwt));
        List<String> wards = jwt.getClaimAsStringList("wards");  // provider-specific claim
        if (wards != null) {
            wards.forEach(ward -> authorities.add(new SimpleGrantedAuthority("WARD_" + ward)));
        }
        return authorities;
    });
    return converter;
}
```

A resource server is stateless and needs no `UserDetailsService`. Read the caller with
`@AuthenticationPrincipal Jwt jwt` rather than casting `getPrincipal()`.

## First-party tokens

Issue your own tokens only when there is no authorization server to delegate to; the resource
server support can validate self-issued JWTs too. If you do:

- Validate `iss`, `aud`, `exp` and a token-type claim, and accept only access tokens on the bearer
  filter — a refresh token presented as a bearer token must be a 401.
- Catch `ExpiredJwtException` inside the filter. Escaping it turns an expired token into a 500.
- Check the current account state (enabled, locked, expired credentials) on every request; claims
  are a snapshot from issue time.
- Let infrastructure failures stay 5xx. Catching `AuthenticationException` broadly around a user
  lookup turns a database outage into "invalid credentials".
- Rotate refresh tokens on every use and revoke the previous one, keyed by a hashed token family.
- Keep the signing key in the environment. HS256 needs at least a 256-bit key or
  `Keys.hmacShaKeyFor` throws `WeakKeyException`.

## Method security

`@EnableMethodSecurity` enables `@PreAuthorize`/`@PostAuthorize`. It is proxy-based, so the same
self-invocation rule as `@Transactional` applies: an internal `this.method()` call is unchecked.

```java
@PreAuthorize("hasRole('ADMIN') or #userId == authentication.principal.id")
UserProfile getProfile(UUID userId) { … }

@PreAuthorize("@visitSecurity.isAttending(#visitId, authentication)")
VisitNotes readNotes(UUID visitId) { … }
```

Put the annotations on the service, not the controller: the controller is one of several entry
points, the service is the actual boundary. `@PostAuthorize` loads the object before deciding, so
never use it where loading itself is the sensitive operation.

## Errors from the filter chain

`@RestControllerAdvice` cannot see exceptions thrown before the dispatcher servlet, which is where
URL-level authentication and authorization failures happen. Without an `AuthenticationEntryPoint`
and an `AccessDeniedHandler`, API clients get an empty 401/403 body or a redirect to a login page.
Emit the same Problem Details shape as the rest of the API from both.

Method security is the exception: a `@PreAuthorize` denial throws `AuthorizationDeniedException`
(an `AccessDeniedException`) inside the dispatcher, so it does reach the advice. An advice with an
`@ExceptionHandler(Exception.class)` catch-all turns it into a 500. Map `AccessDeniedException` to
403 in the advice, or let it propagate instead of catching it.

Missing or invalid credentials on a protected route is 401; an authenticated caller lacking the
authority is 403. An invalid token presented to a public route is still a 401 — the credential was
supplied and it was bad.

## CSRF and CORS

Disable CSRF only for an API authenticated purely by an `Authorization` header. As soon as a
browser sends a cookie automatically, CSRF protection is load-bearing; a cookie-based SPA uses
`CookieCsrfTokenRepository.withHttpOnlyFalse()`.

Enable CORS in the chain with `http.cors(Customizer.withDefaults())`; Security enables it by itself
only when a `UrlBasedCorsConfigurationSource` bean exists. With neither, a preflight, which never
carries credentials, is answered 401 before any `@CrossOrigin` is consulted. Once enabled, Security
uses a `CorsConfigurationSource` bean if there is one and otherwise the MVC configuration, including
`@CrossOrigin`. Prefer the bean for an API-wide policy so the rules live in one place.

## Passwords

`PasswordEncoderFactories.createDelegatingPasswordEncoder()` stores an `{id}` prefix and lets the
algorithm be upgraded later. A bare `BCryptPasswordEncoder` cannot be migrated without resetting
every password. Use strength 12 for bcrypt in production.

## Old patterns

<details>
<summary>Configuration styles that no longer compile</summary>

```java
// Security 5: adapter + chained matchers
public class PortalSecurity extends WebSecurityConfigurerAdapter {
    protected void configure(HttpSecurity http) throws Exception {
        http.authorizeRequests().antMatchers("/reports/**").hasRole("AUDITOR")
            .and().formLogin();
    }
}
```

Both the adapter and the chained `and()` DSL were removed. `authorizeRequests()` and
`antMatchers()` went with them. There is no compatibility flag; rewrite as a `SecurityFilterChain`
bean with the lambda DSL.
</details>

<!-- sources: rrezart-spring-boot, adityamparikh-boot4, spring-docs, spring-boot-wiki -->
