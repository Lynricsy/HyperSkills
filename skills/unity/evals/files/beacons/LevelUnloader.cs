using UnityEngine;

public class LevelUnloader : MonoBehaviour
{
    [SerializeField] private GameObject levelRoot;

    public void Unload()
    {
        Destroy(levelRoot);

        // Every beacon removes itself in OnDisable, so the registry must be empty here.
        if (BeaconRegistry.Instance.Count > 0)
            Debug.LogError($"{BeaconRegistry.Instance.Count} beacons leaked");
    }
}
