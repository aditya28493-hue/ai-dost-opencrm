// Keep the DOM table element separate from the translator to prevent
// accidental shadowing of the translation function.
export function renderTable(headers, rows, translateLabel, doc = document) {
  const wrap=doc.createElement('div');
  wrap.className='table-wrap';
  const tableEl=doc.createElement('table'), head=doc.createElement('thead'), headerRow=doc.createElement('tr');
  for(const label of headers){
    const th=doc.createElement('th');
    th.textContent=translateLabel(label);
    th.scope='col';
    headerRow.append(th);
  }
  head.append(headerRow);
  tableEl.append(head);
  const body=doc.createElement('tbody');
  for(const row of rows){
    const tr=doc.createElement('tr');
    for(const value of row){
      const td=doc.createElement('td');
      td.append(value instanceof doc.defaultView.Node?value:doc.createTextNode(String(value)));
      tr.append(td);
    }
    body.append(tr);
  }
  tableEl.append(body);
  wrap.append(tableEl);
  return wrap;
}
