using UnityEngine;

// Placed about 40 times in the level, at LevelRoot/Sector_N/Tower_N/Beacon. Gameplay switches
// beacons off and on with SetActive. LevelUnloader removes a level.
public class Beacon : MonoBehaviour
{
    // Unity calls every Awake in the scene before any OnEnable, so Instance is always set here.
    private void OnEnable() => BeaconRegistry.Instance.Add(this);

    private void OnDisable() => BeaconRegistry.Instance.Remove(this);
}
