using System.Collections.Generic;
using UnityEngine;

public class PickCache : MonoBehaviour
{
    private readonly Dictionary<int, Bounds> _bounds = new();

    public Bounds Get(Renderer target)
    {
        int key = target.GetInstanceID();
        if (!_bounds.TryGetValue(key, out Bounds bounds))
            _bounds[key] = bounds = target.bounds;
        return bounds;
    }
}
