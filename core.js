(function (root) {
  "use strict";
  const icons = {
    water: '<path d="M25 23h30l-4 37H29z" fill="#b9e2ed"/><path d="M27 37c8-5 14 5 26-1M25 23h30M33 12l4-5m9 7 4-5"/>',
    food: '<ellipse cx="40" cy="41" rx="22" ry="17" fill="#f3c278"/><ellipse cx="40" cy="41" rx="12" ry="9" fill="#fff1d8"/><path d="M12 18v16m-5-16v9q0 7 5 7t5-7v-9m-5 16v26m55-42c-6 7-7 15-7 22h7v20"/>',
    toilet: '<path d="M17 18h13v24H17z" fill="#d7d6f2"/><path d="M27 39h34c0 11-7 18-18 18h-8c-7 0-12-7-12-14z" fill="#f0edff"/><path d="M35 57l-3 7h20l-5-7M20 24h5"/>',
    rest: '<path d="M12 48h56v12H12z" fill="#b4dacd"/><path d="M15 47V29q0-5 5-5h5q5 0 5 5v18M30 35h25q13 0 13 12" fill="#d9eee6"/><path d="M15 60v5m50-5v5m-29-47h9l-9 9h9m5-17h7l-7 8h7"/>',
    help: '<path d="M12 42l13-13q4-4 9 0l6 5 7-6q5-3 9 1l12 13-18 17-11-6-9 4z" fill="#f5c7ae"/><path d="M40 34l-8 8q-3 4 1 6 3 2 6-1l5-5 13 12M47 52l-5 5m11-10-5 6"/>',
    pain: '<path d="M41 12l-18 28h15l-3 25 23-34H43l7-19z" fill="#f4ac9f"/><path d="M17 22l-5-4m49 33 6 3"/>',
    hot: '<circle cx="40" cy="38" r="15" fill="#f7c568"/><path d="M40 10v7m0 42v7M12 38h7m42 0h7M20 18l5 5m30 30 5 5m0-40-5 5M25 53l-5 5"/>',
    cold: '<path d="M40 11v56M15 25l50 28m0-28L15 53M33 16l7 7 7-7M33 62l7-7 7 7M16 34l10-3-2-10m32 37-2-10 10-3m-48 0 10 3-2 10m32-37-2 10 10 3" fill="none"/>',
    yes: '<circle cx="40" cy="39" r="25" fill="#bde6ca"/><path d="m27 39 9 10 18-22" stroke-width="5"/>',
    no: '<circle cx="40" cy="39" r="25" fill="#f4c2ba"/><path d="m30 29 20 20m0-20L30 49" stroke-width="5"/>',
    stop: '<path d="M23 14h34l12 12v27L56 65H24L12 52V27z" fill="#f4c2ba"/><path d="M31 48V32q0-4 4-4v-5q0-4 4-4t4 4v5q5-3 6 2 5-1 5 4v10q0 11-13 12-8 0-13-8l-5-8q-2-5 3-6z" fill="#fff0e8"/>',
    wait: '<circle cx="40" cy="39" r="25" fill="#f8dd99"/><path d="M40 22v18l12 7"/>',
    happy: '<circle cx="40" cy="39" r="25" fill="#f8d77d"/><path d="M28 44q12 15 24 0M30 32h1m18 0h1" stroke-width="4"/>',
    sad: '<circle cx="40" cy="39" r="25" fill="#c5dcf2"/><path d="M28 49q12-14 24 0M30 32h1m18 0h1" stroke-width="4"/>',
    angry: '<circle cx="40" cy="39" r="25" fill="#f3b6a7"/><path d="m27 29 9 5m17-5-9 5m-14 15q10-9 20 0" stroke-width="4"/>',
    calm: '<path d="M13 46q10-12 20 0t20 0 15 0M13 34q10-12 20 0t20 0 15 0" fill="none"/><circle cx="40" cy="18" r="7" fill="#f6d687"/>',
    worried: '<circle cx="40" cy="39" r="25" fill="#e0cef4"/><path d="m27 32 9-5m8 0 9 5m-24 17q11-9 22 0" stroke-width="4"/>',
    tired: '<circle cx="40" cy="39" r="25" fill="#d4cff0"/><path d="M26 33q5 5 10 0m8 0q5 5 10 0M34 49h12"/>',
    outside: '<path d="M10 55l18-27 13 17 10-13 19 23z" fill="#a9d8bd"/><circle cx="52" cy="18" r="8" fill="#f6d687"/>',
    music: '<path d="M33 53V23l25-6v29M33 29l25-6" fill="none"/><ellipse cx="25" cy="55" rx="9" ry="6" fill="#c6b2ea"/><ellipse cx="50" cy="48" rx="9" ry="6" fill="#c6b2ea"/>',
    book: '<path d="M40 27q-12-9-27-5v31q15-4 27 5 12-9 27-5V22q-15-4-27 5z" fill="#c5dcf2"/><path d="M40 27v31M20 30l12 2m-12 6 12 2m16-8 12-2m-12 10 12-2"/>',
    play: '<path d="M23 27q-8 1-13 24-2 11 8 8l13-9h18l13 9q10 3 8-8-5-23-13-24z" fill="#c7b7ec"/><path d="M24 34v12m-6-6h12m22-3h1m6 7h1" stroke-width="4"/>',
    talk: '<path d="M15 18h40q10 0 10 10v16q0 9-10 9H34l-13 10V52q-8-2-8-10V28q0-10 2-10z" fill="#b6dfd1"/><path d="M25 35h1m12 0h1m12 0h1" stroke-width="5"/>'
  };
  const colors = ["mint","sun","lilac","peach","blue","rose"];
  function tile(icon, en, es, phrase, frase, color) {
    return { icon, en, es, phrase: phrase || en, frase: frase || es, color: color || "mint" };
  }
  function defaults() {
    return [
      { name:"Everyday needs", description:"Common requests for everyday situations.", tiles:[
        tile("water","Water","Agua","I need water","Necesito agua","blue"),
        tile("food","Food","Comida","I am hungry","Tengo hambre","sun"),
        tile("toilet","Bathroom","Baño","I need the bathroom","Necesito ir al baño","lilac"),
        tile("rest","Rest","Descanso","I need to rest","Necesito descansar","mint"),
        tile("help","Help","Ayuda","I need help","Necesito ayuda","peach"),
        tile("pain","Pain","Dolor","I am in pain","Me duele algo","rose"),
        tile("hot","Hot","Calor","I feel hot","Tengo calor","sun"),
        tile("cold","Cold","Frío","I feel cold","Tengo frío","blue"),
        tile("yes","Yes","Sí","Yes","Sí","mint"),
        tile("no","No","No","No","No","rose"),
        tile("stop","Stop","Alto","Please stop","Por favor, para","peach"),
        tile("wait","Wait","Espera","Please wait","Por favor, espera","lilac")
      ]},
      { name:"Feelings", description:"Share how you feel with a simple tap.", tiles:[
        tile("happy","Happy","Feliz","I feel happy","Me siento feliz","sun"),
        tile("sad","Sad","Triste","I feel sad","Me siento triste","blue"),
        tile("angry","Angry","Enojado","I feel angry","Siento enojo","rose"),
        tile("calm","Calm","En calma","I feel calm","Me siento en calma","mint"),
        tile("worried","Worried","Preocupado","I feel worried","Estoy preocupado","lilac"),
        tile("tired","Tired","Cansado","I feel tired","Estoy cansado","peach")
      ]},
      { name:"Activities", description:"Choose what you would like to do next.", tiles:[
        tile("outside","Outside","Afuera","I want to go outside","Quiero salir","mint"),
        tile("music","Music","Música","I want to listen to music","Quiero escuchar música","lilac"),
        tile("book","Read","Leer","I want to read","Quiero leer","blue"),
        tile("play","Play","Jugar","I want to play","Quiero jugar","sun"),
        tile("talk","Talk","Hablar","I want to talk","Quiero hablar","peach"),
        tile("rest","Rest","Descanso","I want to rest","Quiero descansar","mint")
      ]}
    ];
  }
  function validateBoards(input) {
    if (!Array.isArray(input) || !input.length || input.length > 30) throw new Error("Expected 1–30 boards.");
    const str = (v, max, required) => {
      if (typeof v !== "string" || v.length > max || (required && !v.trim())) throw new Error("Invalid board text.");
      return v.trim();
    };
    return input.map(b => {
      if (!b || !Array.isArray(b.tiles) || !b.tiles.length || b.tiles.length > 24) throw new Error("Each board needs 1–24 tiles.");
      return { name:str(b.name,40,true), description:str(b.description || "",90,false), tiles:b.tiles.map(t => {
        if (!t || !Object.prototype.hasOwnProperty.call(icons,t.icon) || !colors.includes(t.color)) throw new Error("Unknown tile icon or color.");
        return { icon:t.icon, color:t.color, en:str(t.en,32,true), es:str(t.es || "",32,false), phrase:str(t.phrase,160,true), frase:str(t.frase || "",160,false) };
      }) };
    });
  }
  const api = { icons, colors, defaults, validateBoards };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SignalCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
