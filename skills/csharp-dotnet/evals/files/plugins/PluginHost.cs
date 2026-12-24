using System.Diagnostics.CodeAnalysis;
using System.Reflection;

namespace Contoso.Pipeline;

public static class PluginHost
{
    public static IReadOnlyList<IPlugin> Load(PluginOptions options)
    {
        if (options.ScanAssemblies)
        {
            return ReflectionScanner.Scan(options.Directory);
        }
        return options.Explicit;
    }
}

internal static class ReflectionScanner
{
    [RequiresUnreferencedCode("Loads plug-in assemblies by path and instantiates types by reflection.")]
    public static IReadOnlyList<IPlugin> Scan(string directory) =>
        Directory.EnumerateFiles(directory, "*.dll")
            .SelectMany(path => Assembly.LoadFrom(path).GetTypes())
            .Where(t => typeof(IPlugin).IsAssignableFrom(t) && !t.IsAbstract)
            .Select(t => (IPlugin)Activator.CreateInstance(t)!)
            .ToList();
}

public interface IPlugin { void Run(); }

public sealed record PluginOptions(bool ScanAssemblies, string Directory, IReadOnlyList<IPlugin> Explicit);
