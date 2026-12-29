import { CONTENT } from '../../../testing/content-testing';
import { buildTimeline } from './timeline';

describe('buildTimeline', () => {
  const { experience } = CONTENT.es.resume;
  const timeline = buildTimeline(experience, 2026);

  it('starts at the first job and keeps every span inside the axis', () => {
    expect(timeline.first).toBe(2008);
    for (const span of timeline.lanes.flatMap((lane) => lane.spans)) {
      expect(span.left).toBeGreaterThanOrEqual(0);
      expect(span.left + span.width).toBeLessThanOrEqual(100.01);
    }
  });

  it('puts each job in the lanes of its platforms', () => {
    const [ibmi, web] = timeline.lanes;

    expect(ibmi.spans.map((span) => span.company)).toEqual(
      experience.filter((job) => job.platforms.includes('ibmi')).map((job) => job.company),
    );
    expect(web.spans.length).toBe(experience.filter((job) => job.platforms.includes('web')).length);
  });
});
