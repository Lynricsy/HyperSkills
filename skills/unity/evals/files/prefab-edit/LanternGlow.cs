using UnityEngine;

public class LanternGlow : MonoBehaviour
{
    [SerializeField] private float _intensity = 1f;
    [SerializeField] private Color _tint = Color.white;
    [SerializeField] private Renderer _target;
}
