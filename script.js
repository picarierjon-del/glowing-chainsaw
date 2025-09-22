// ... resto del tuo codice invariato ...

// Aggiorna le date di scadenza IVA se necessario
function ivaReminder(){
  const now = new Date();
  const q = Math.floor(now.getMonth()/3)+1;
  let mEnd = q*3, y = now.getFullYear();
  if(mEnd>12){ mEnd=3; y++; }
  // Modifica qui le date se cambiano le scadenze
  const dates = [[4,30],[7,31],[10,31],[1,31]];
  const [m,d] = dates[q%4];
  const due = new Date(y, m-1, d);
  const diff = Math.ceil((due - now) / (1000*60*60*24));
  document.getElementById('ivaReminder')
    .textContent = `Prossima scadenza: ${due.toLocaleDateString()} (mancano ${diff} giorni)`;
}
