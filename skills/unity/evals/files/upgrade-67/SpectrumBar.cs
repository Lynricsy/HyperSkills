using UnityEngine.UIElements;

// Used from AudioPanel.uxml as <SpectrumBar bands="16" />.
public class SpectrumBar : VisualElement
{
    public int Bands { get; set; } = 8;

    public new class UxmlFactory : UxmlFactory<SpectrumBar, UxmlTraits> { }

    public new class UxmlTraits : VisualElement.UxmlTraits
    {
        private readonly UxmlIntAttributeDescription _bands =
            new UxmlIntAttributeDescription { name = "bands", defaultValue = 8 };

        public override void Init(VisualElement ve, IUxmlAttributes bag, CreationContext cc)
        {
            base.Init(ve, bag, cc);
            ((SpectrumBar)ve).Bands = _bands.GetValueFromBag(bag, cc);
        }
    }
}
