/**
 * Checks if an event is a TouchEvent.
 * @param event - The event to check.
 * @returns True if the event is a TouchEvent.
 */
const isTouchEvent = (
  event: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent,
): event is TouchEvent | React.TouchEvent => "touches" in (event as TouchEvent);

export default isTouchEvent;
