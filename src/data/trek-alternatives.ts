// Original editorial comparison prompts based on the existing route guides.
// These are trade-offs to discuss, not personalised suitability assessments.
type Alternate = { readonly slug: string; readonly angle: string; readonly difference: string };
export const trekAlternatives: Record<string, readonly [Alternate, Alternate]> = {
  "poon-hill": [
    {slug:"annapurna-base-camp",angle:"Stay in the Annapurna region",difference:"Swap the viewpoint goal for a longer approach into the mountain sanctuary. Base camp is higher; ask about extra time and overnight elevations."},
    {slug:"langtang-valley",angle:"Explore a different valley",difference:"Instead of a short Pokhara-based approach, consider the road journey north of Kathmandu and a longer valley walk. Optional ridge excursions change the effort."},
  ],
  "annapurna-base-camp": [
    {slug:"poon-hill",angle:"A shorter walking commitment",difference:"Keep the Annapurna landscape but focus on the viewpoint rather than the sanctuary. Sustained uphill steps still require preparation; confirm transfer time."},
    {slug:"langtang-valley",angle:"A different multi-day setting",difference:"Compare the alpine valley and Tamang settlements with the sanctuary approach. Both need sensible pacing and road contingencies; optional higher walks change the plan."},
  ],
  "langtang-valley": [
    {slug:"annapurna-base-camp",angle:"A mountain-sanctuary objective",difference:"Look at a similar broad time band but a different landscape and base-camp goal. Review its higher landmark, seasonal trail conditions and access via Pokhara."},
    {slug:"poon-hill",angle:"If time is tighter",difference:"Compare the Annapurna viewpoint route with the longer valley approach. The lower landmark does not make uphill steps effortless, and transfers still take time."},
  ],
  "everest-base-camp": [
    {slug:"manaslu-circuit",angle:"A high pass instead of base camp",difference:"Both are long, high-altitude routes. Manaslu adds a remote circuit and restricted-area permit considerations; Everest commonly depends on mountain-flight access."},
    {slug:"annapurna-base-camp",angle:"Another base-camp objective",difference:"Compare the Annapurna sanctuary with the Khumbu approach. The broad time allowance and altitude landmark differ; neither should be compressed to fit a deadline."},
  ],
  "manaslu-circuit": [
    {slug:"everest-base-camp",angle:"Another ambitious Himalayan goal",difference:"Compare a high-pass circuit with the Khumbu base-camp approach. The permit, access and weather contingencies differ substantially; both need qualified pacing."},
    {slug:"langtang-valley",angle:"Valley trekking with a different commitment",difference:"Langtang has a road-based approach and a shorter broad time allowance than Manaslu. Higher optional walks can add effort; confirm permits and logistics separately."},
  ],
};
