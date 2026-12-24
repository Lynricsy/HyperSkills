using Unity.Entities;
using Unity.Mathematics;
using Unity.Transforms;

public struct CometSpin : IComponentData { public float RadiansPerSecond; }

public partial class CometSystem : SystemBase
{
    protected override void OnUpdate()
    {
        float dt = SystemAPI.Time.DeltaTime;
        Entities.ForEach((ref LocalTransform t, in CometSpin spin) =>
        {
            t = t.RotateY(spin.RadiansPerSecond * dt);
        }).ScheduleParallel();
    }
}
