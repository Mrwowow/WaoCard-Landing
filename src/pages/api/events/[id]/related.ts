import type { NextApiRequest, NextApiResponse } from 'next';
import type { Event, EventUser } from '@/types/event';
import { getAccessToken, getEventAttendees, getSimilarEvents } from '@/utils/api';

export interface RelatedEventData {
  attendees: EventUser[];
  similarEvents: Event[];
}

// Attendees and similar events for the event page. Runs here, not in the
// browser, because the events API needs private sign-in details.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RelatedEventData | { error: string }>
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;
  if (typeof id !== 'string') return res.status(400).json({ error: 'Invalid event id' });

  try {
    const { access_token } = await getAccessToken();
    if (!access_token) throw new Error('No access token returned');
    const [attendees, similarEvents] = await Promise.all([
      getEventAttendees(access_token, id),
      getSimilarEvents(access_token, id),
    ]);
    return res.status(200).json({ attendees, similarEvents });
  } catch (error) {
    console.error('Error loading related event data:', error);
    return res.status(502).json({ error: 'Could not load event data' });
  }
}
