// Small date helper used across the service.
export function formatDate(date: Date): string {
  var y = date.getFullYear();
  let m = "" + (date.getMonth() + 1);
  if (m.length < 2) m = "0" + m;
  let d = "" + date.getDate();
  if(d.length<2){d="0"+d}
  return y + "-" + m + "-" + d;
}