// pubspec.lock: flutter_riverpod 3.5.0, mocktail 1.0.4
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mocktail/mocktail.dart';

class User {
  const User(this.name);
  final String name;
}

class NetworkException implements Exception {}

abstract interface class ProfileRepository {
  Future<User> fetch();
}

final profileRepositoryProvider = Provider<ProfileRepository>((ref) => throw UnimplementedError());

class ProfileNotifier extends AsyncNotifier<User> {
  @override
  Future<User> build() => ref.watch(profileRepositoryProvider).fetch();
}

final profileProvider = AsyncNotifierProvider<ProfileNotifier, User>(ProfileNotifier.new);

class MockProfileRepository extends Mock implements ProfileRepository {}

void main() {
  test('exposes AsyncError when the repository fails', () async {
    final repo = MockProfileRepository();
    when(repo.fetch).thenAnswer((_) async => throw NetworkException());
    final container = ProviderContainer(
      overrides: [profileRepositoryProvider.overrideWithValue(repo)],
    );
    addTearDown(container.dispose);
    container.listen(profileProvider, (_, _) {});

    await Future<void>.delayed(const Duration(milliseconds: 100));

    // Fails: Actual: AsyncLoading<User>(error: Instance of 'NetworkException', ...)
    expect(container.read(profileProvider), isA<AsyncError<User>>());
  });
}
