import { DiaryState, PhotosMap } from '../types/diary';

interface PrintDiaryViewProps {
  state: DiaryState;
  photos: PhotosMap;
}

export function PrintDiaryView({ state, photos }: PrintDiaryViewProps) {
  return (
    <div className="print-only">
      <div className="print-page">
        <h1>IL MIO VIAGGIO IN EUROPA — BREMA • PARIGI</h1>
        <p><strong>Nome:</strong> {state.nome || '________________'}</p>
        <p><strong>Date del viaggio:</strong> {state.dateViaggio || '________________'}</p>
        {photos.copertina && <img src={photos.copertina} alt="Copertina" className="print-photo" />}
        <div className="print-box">
          <h3>La mia valigia delle parole</h3>
          <p>{state.valigiaParole.length > 0 ? state.valigiaParole.join(' • ') : '—'}</p>
        </div>
      </div>

      <div className="print-page">
        <h2>TAPPA 1 • BREMA (GERMANIA)</h2>
        <div className="print-box">
          <h3>Fotografia N. 1</h3>
          {photos.brema_1 && <img src={photos.brema_1} alt="Brema 1" className="print-photo" />}
          <p><strong>Che cosa ho fotografato?</strong> {state.bremaFoto1Cosa || '—'}</p>
          <p><strong>Una parola per descriverlo:</strong> {state.bremaFoto1Parola || '—'}</p>
        </div>
        <div className="print-box">
          <h3>Fotografia N. 2</h3>
          {photos.brema_2 && <img src={photos.brema_2} alt="Brema 2" className="print-photo" />}
          <p><strong>Che cosa ho fotografato?</strong> {state.bremaFoto2Cosa || '—'}</p>
          <p><strong>Mi è piaciuto?</strong> {state.bremaFoto2Piaciuto || '—'}</p>
        </div>
        <div className="print-box">
          <h3>Italiano • Racconto la mia visita</h3>
          {photos.brema_preferita && <img src={photos.brema_preferita} alt="Brema preferita" className="print-photo" />}
          <p>Sono a {state.bremaItSonoA || '___'}.</p>
          <p>Questa fotografia rappresenta {state.bremaItRappresenta || '___'}.</p>
          <p>Vedo {state.bremaItVedo || '___'}.</p>
          <p>Mi è piaciuto perché {state.bremaItPiaciutoPerche || '___'}.</p>
        </div>
        <div className="print-box">
          <h3>English &amp; Español • Bremen</h3>
          <p><strong>EN:</strong> This is a {state.bremaEnThisIsA || '___'}. It is {state.bremaEnItIs || '___'}. I like {state.bremaEnILike || '___'}.</p>
          {state.bremaEnFrase && <p><em>{state.bremaEnFrase}</em></p>}
          <p><strong>ES:</strong> Esta es una {state.bremaEsEstaEsUna || '___'}. La ciudad es {state.bremaEsLaCiudadEs || '___'}. Me gusta {state.bremaEsMeGusta || '___'}.</p>
          {state.bremaEsFrase && <p><em>{state.bremaEsFrase}</em></p>}
        </div>
      </div>

      <div className="print-page">
        <h2>TAPPA 2 • PARIGI (FRANCIA)</h2>
        <div className="print-box">
          <h3>Fotografia N. 1</h3>
          {photos.parigi_1 && <img src={photos.parigi_1} alt="Parigi 1" className="print-photo" />}
          <p><strong>Che cosa ho fotografato?</strong> {state.parigiFoto1Cosa || '—'}</p>
          <p><strong>Una parola per descriverlo:</strong> {state.parigiFoto1Parola || '—'}</p>
        </div>
        <div className="print-box">
          <h3>Fotografia N. 2</h3>
          {photos.parigi_2 && <img src={photos.parigi_2} alt="Parigi 2" className="print-photo" />}
          <p><strong>Che cosa ho fotografato?</strong> {state.parigiFoto2Cosa || '—'}</p>
          <p><strong>Mi è piaciuto?</strong> {state.parigiFoto2Piaciuto || '—'}</p>
        </div>
        <div className="print-box">
          <h3>Italiano • Racconto la mia visita</h3>
          {photos.parigi_preferita && <img src={photos.parigi_preferita} alt="Parigi preferita" className="print-photo" />}
          <p>Sono a {state.parigiItSonoA || '___'}.</p>
          <p>Questa fotografia rappresenta {state.parigiItRappresenta || '___'}.</p>
          <p>Vedo {state.parigiItVedo || '___'}.</p>
          <p>La cosa più bella è stata {state.parigiItCosaPiuBella || '___'}.</p>
        </div>
        <div className="print-box">
          <h3>English &amp; Español • Paris</h3>
          <p><strong>EN:</strong> It is very {state.parigiEnItIsVery || '___'}. I like {state.parigiEnILike || '___'}. My favourite place is {state.parigiEnFavouritePlace || '___'}.</p>
          {state.parigiEnFrase && <p><em>{state.parigiEnFrase}</em></p>}
          <p><strong>ES:</strong> Es muy {state.parigiEsEsMuy || '___'}. Me gusta {state.parigiEsMeGusta || '___'}. Mi lugar favorito es {state.parigiEsLugarFavorito || '___'}.</p>
          {state.parigiEsFrase && <p><em>{state.parigiEsFrase}</em></p>}
        </div>
      </div>

      <div className="print-page">
        <h2>MATEMATICA • IL VIAGGIO IN NUMERI</h2>
        <div className="print-box">
          <p>Da casa a Brema: {state.distCasaBrema || '___'} km</p>
          <p>Da Brema a Parigi: {state.distBremaParigi || '___'} km</p>
          <p>Da Parigi a casa: {state.distParigiCasa || '___'} km</p>
          <p>Distanza più lunga: {state.distPiuLungaScelta || '___'} ({state.distPiuGrande || '___'} km) • Più piccola: {state.distPiuPiccola || '___'} km</p>
        </div>
        <div className="print-box">
          <h3>Piccoli problemi di viaggio</h3>
          <p>1. 8 + 5 = {state.math1Risposta || '___'}</p>
          <p>2. 17 − 9 = {state.math2Risposta || '___'}</p>
          <p>3. 6 + 7 = {state.math3Risposta || '___'}</p>
          <p>4. 14 − 4 = {state.math4Risposta || '___'}</p>
        </div>
        <div className="print-box">
          <h3>La mia missione speciale e il mio ricordo</h3>
          <p>Musicanti di Brema: {state.missioneBremaMusicanti || '—'} • Cibo Brema: {state.missioneBremaCiboCosa || '—'}</p>
          <p>Torre Eiffel: {state.missioneParigiTorre || '—'} • Cibo Parigi: {state.missioneParigiCiboCosa || '—'}</p>
          <p>Città preferita: {state.ricordoCittaPreferita || '—'} • Posto preferito: {state.ricordoPostoPreferito || '—'}</p>
          <p>Cosa più divertente: {state.ricordoCosaDivertente || '—'} • Cosa nuova: {state.ricordoCosaNuova || '—'}</p>
          <p>Emozioni: {state.ricordoEmozioni.join(', ') || '—'}</p>
          {photos.ricordo_finale && <img src={photos.ricordo_finale} alt="Ricordo finale" className="print-photo" />}
        </div>
        <h2 style={{ textAlign: 'center' }}>BRAVO! QUESTO DIARIO L&apos;HO REALIZZATO IO!</h2>
      </div>
    </div>
  );
}
