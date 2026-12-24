using System.Diagnostics;

// QA installs Development Builds and reads these lines from the device log.
public static class TraceLog
{
    [Conditional("DEVELOPMENT_BUILD")]
    public static void Write(string message) => UnityEngine.Debug.Log("[trace] " + message);
}
