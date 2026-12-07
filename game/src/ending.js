// The last card: what the light does to the bay, and what becomes of the keeper.

const overlay = document.getElementById("ending");
const card = document.getElementById("endingCard");

let onRestart = () => window.location.reload();

export function setRestartHandler(fn) {
  onRestart = fn;
}

export function showEnding(spokeToHim) {
  const last = spokeToHim
    ? "You go down the sixty steps and sit on Elias's chest until he wakes. He looks up the stairwell at the turning light, and laughs, and then cries a little, and holds your head in his cold hands."
    : "At dawn you go down the sixty steps, and find him where you left him, and sit on his chest until he wakes. He looks up the stairwell at the turning light for a long time without saying anything at all.";

  card.innerHTML = `
    <div class="kicker">Cormorant Point</div>
    <p class="fade" style="animation-delay:.2s">The shutter swings wide, and the lens drinks the flame and throws it out — one long gold arm, sweeping the water, sweeping back, sweeping out again.</p>
    <p class="fade" style="animation-delay:1s">Out in the dark, a ship's bell answers. Then another. Then, far off, an engine changes its mind and turns for open water.</p>
    <p class="fade" style="animation-delay:1.8s">${last}</p>
    <p class="fade" style="animation-delay:2.6s">Nobody ever knows a cat lit the Cormorant light.<br>That is all right. The ships know.</p>
    <div class="acts fade" style="animation-delay:3.4s">
      <button class="big" id="btnAgain">Walk it again</button>
      <button class="big ghost" id="btnStay">Stay a while</button>
    </div>`;
  overlay.classList.add("show");
  document.getElementById("stage").classList.add("ended");
  document.getElementById("btnAgain").addEventListener("click", () => onRestart(true));
  document.getElementById("btnStay").addEventListener("click", () => {
    overlay.classList.remove("show");
    document.getElementById("stage").classList.remove("ended");
  });
}
