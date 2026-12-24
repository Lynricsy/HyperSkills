using System.Collections.Generic;
using UnityEngine;

public class BeaconRegistry : MonoBehaviour
{
    public static BeaconRegistry Instance { get; private set; }

    private readonly List<Beacon> _active = new();

    private void Awake() => Instance = this;

    public int Count => _active.Count;

    public void Add(Beacon beacon) => _active.Add(beacon);
    public void Remove(Beacon beacon) => _active.Remove(beacon);
}
