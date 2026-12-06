//   - This file is part of ChessHelper Extension
//  <https://github.com/gerwld/ChessHelper-extension/blob/main/README.md>,
//   - Copyright (C) 2023-present ChessHelper Extension
//   -
//   - ChessHelper Extension is a software: you can redistribute it, but you are not allowed to modify it under the terms of the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0) License.
//   -
//   - ChessHelper Extension is distributed in the hope that it will be useful,
//   - but WITHOUT ANY WARRANTY; without even the implied warranty of
//   - MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
//   - Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0) License for more details.
//   -
//   - You should have received a copy of the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0) License
//   - along with ChessHelper Extension.  If not, see <https://creativecommons.org/licenses/by-nc-nd/4.0/>.

(() => {
  "use strict";
  (() => {
    const browser_cr = chrome ? chrome : browser;
    let interval0, interval1, interval2, interval3;
    const fonts = ["roboto", "poppins", "caprasimo", "playfair", "merriweather", "noto_sans", "nunito", "montserrat", "pixelify", "gabarito", "roboto_condensed", "inter"];
    const themes = [ "frutiger_aero_green", "frutiger_aero_dimmed", "night_owl", "purple_dark", "kittens", "ws_type", "srl", "amoled", "chains", "frutiger_aero", "glitter", "greener_green", "pink", "yellow"];
    const pieces = ["anime", "dani_maccari", "itchy", "itchy2", "marble", "ridiculus", "kiwen_suwi", "pjaworski",
      "cburnett",
      "cburnett_jp",
      "pjaworski_ice",
      "pjaworski_metal",
      "pjaworski_forest",
      "pjaworski_bluelake",
      "pjaworski_bluelake2",
      "pjaworski_purple",
      "pjaworski_pink",
      "new_metropol",
      "ancient_set",
      "32bit",
      "letters",
      "pjaworskim_mramor",
      "pjaworskim_metal",
      "pjaworskim_blue",
      "pjaworski_muesli",
      "anarcandy",
      "celtic",
      "dbenbenn",
      "fantasy",
      "gioco",
      "leipzig",
      "staunty",
      "cardinal",
      "chess7",
      "dubrovny",
      "fresca",
      "icpieces",
      "libra",
      "spatial",
      "tatiana",
      "maestro"
    ];
    const boards = ["anime", "arcade", "gray_eyes", "peppermint", "blackwhite", "green2", "polarizer", "darkblue", "purple", "disa_board", "middaysun", "teal", "disa_night", "overheated_stain", "webpunk", "glass", "paperice", "wood", "26brown", "deepblue", "losangeles", "softlightblue",
      "26dmblue", "dmblue2", "midblue", "softpurple",
      "autumn", "field", "nightindesert", "someunix",
      "bluenblack", "iceberg", "revo", "twilight",
      "dbhc", "jelly", "softbrown", "emerald", "industrial"];

    console.log("boards: " + boards.length + ", pieces: " + pieces.length + ", themes: " + themes.length);

    function locReloadIfCanvas() {
      const board = document.getElementById('board') || document.getElementById('board-single');
      if (board?.querySelector("canvas"))
        location.reload()
    }


    function setTheme(selectedTheme) {
      if (themes.indexOf(selectedTheme) !== -1)
        setOrRemoveStylesOfItem(`/assets/graphs/themes/${selectedTheme}.css`, true, selectedTheme);
      themes.filter((e) => e !== selectedTheme).forEach((theme) => document.getElementById(theme)?.remove());
    }


    function setFont(selectedFont) {
      if (fonts.indexOf(selectedFont) !== -1)
        setOrRemoveStylesOfItem(`/assets/graphs/fonts/${selectedFont}.css`, true, selectedFont);
      fonts.filter((e) => e !== selectedFont).forEach((font) => document.getElementById(font)?.remove());
    }

    let backup_links = [];

    async function setLazyPieces(isCustomPieces) {

      const allPieces = document.querySelectorAll(".game-preview-lazy-piece");

      // if there's lazy pieces & not default pieces theme is set
      if(allPieces?.length >0 && isCustomPieces) {
        allPieces.forEach((e, i) => {
          let link = e.src + "";
          let link_fragment = link.split(".")?.at(-2)?.split("/")?.at(-1);

          if(link_fragment?.length == 2) {
            backup_links[i] = e.src;
            e.src = ""
          }
          
          link_fragment && e.classList.add(link_fragment)
        })
      }

      // if set back to default, set links back
      else if(allPieces?.length >0 && !isCustomPieces) {
        allPieces.forEach((e, i) => {
          if(backup_links[i])
            e.src = backup_links[i];
        })
      }
    }


    async function setPieces(selectedPieces, oldStatePieces, isInit) {
      const lsBoardCache = JSON.parse(localStorage.getItem("boardOptionsCache"));
      // Timeout for appear and override if not canvas, otherways without any delay
      if (!isInit && lsBoardCache && lsBoardCache?.animationType !== "arcade" && lsBoardCache?.animationType !== "natural") {
        await new Promise(r => setTimeout(r, 200));
      }
      //If pieces changed & isInit
      if (selectedPieces !== oldStatePieces && isInit) {
        locReloadIfCanvas();
        setOrRemoveStylesOfItemLocal(`#board-single, #board {opacity: 0!important; transition: opacity 0ms linear 0ms!important}`, true, "board_l3_appear");
        setTimeout(() => {
          document.getElementById("board_l3_appear")?.remove();
        }, 100);
      }
      //If pieces exist set them, remove others
      if (pieces.indexOf(selectedPieces) !== -1) {
        setOrRemoveStylesOfItem(`/assets/graphs/pieces/${selectedPieces}.css`, true, selectedPieces);
      }
  
      setLazyPieces(selectedPieces !== "default");
      pieces.filter((e) => e !== selectedPieces).forEach((pieces) => document.getElementById(pieces)?.remove());
    }


    async function setBoard(selectedBoard, oldSelectedBoardState, isInit) {
      const lsBoardCache = JSON.parse(localStorage.getItem("boardOptionsCache"));
      // Timeout for appear and override if not canvas, otherways without any delay
      if (!isInit && lsBoardCache && lsBoardCache?.animationType !== "arcade" && lsBoardCache?.animationType !== "natural") {
        await new Promise(r => setTimeout(r, 200));
      }
      //If board changed & isInit
      if (selectedBoard !== oldSelectedBoardState && isInit) {
        locReloadIfCanvas();
        setOrRemoveStylesOfItemLocal(`#board-single, #board {opacity: 0!important; transition: opacity 0ms linear 0ms!important}`, true, "board_l3_appear");
        setTimeout(() => {
          document.getElementById("board_l3_appear")?.remove();
        }, 100);
      }
      //If board exist set it, remove others
      if (boards.indexOf(selectedBoard) !== -1)
        setOrRemoveStylesOfItem(`/assets/graphs/boards/${selectedBoard}.css`, true, selectedBoard);
      boards.filter((e) => e !== selectedBoard).forEach((board) => document.getElementById(board)?.remove());
    }


    browser_cr.storage.local.get("formState", (result) => {
      const state = result.formState.disabled ? { show_aside: true } : result.formState;
      setTheme(state.theme);
      setFont(state.font);
    });



    function splashScreenDelay(delay = 1000) {
      if (delay && !isNaN(delay)) {
        document.body.style.opacity = 0;
        setTimeout(() => (document.body.style.opacity = 1), delay);
      }
    }

    function setOrRemoveStylesOfItem(assetPath, item, item_id) {
      // Fetch the CSS file and append it
      fetch(browser_cr.runtime.getURL(assetPath))
        .then((response) => response.text())
        .then((css) => {
          let current = document.getElementById(item_id);
          let style = document.createElement("style");
          style.textContent = css;
          style.setAttribute("id", item_id);
          if (item && !current) document.head.appendChild(style);
          else if (!item && current instanceof Node) document.head.removeChild(current);
        }).catch(e => { });
    }


    function setOrRemoveStylesOfItemLocal(css, item, item_id) {
      let current = document.getElementById(item_id);
      let style = document.createElement("style");
      style.textContent = css;
      style.setAttribute("id", item_id);
      if (item && !current) document.head.appendChild(style);
      else if (!item && current instanceof Node) document.head.removeChild(current);
    }


    function collapseAside(isCollapsed) {
      if (isCollapsed) {
        const aside = document.querySelector(".nav-component");
        aside.classList.add("collapsed")
        document.body.classList.add("nav-collapsed")
      }
    }


    // Listen for changes in browser_cr.storage.local
    browser_cr.storage.local.onChanged.addListener((changes, namespace) => {
      if (
        changes.formState &&
        changes.formState.newValue &&
        changes.formState.oldValue &&
        JSON.stringify({ ...changes.formState.newValue }) !== JSON.stringify({ ...changes.formState.oldValue })
      ) {
        getCurrentState({ ...changes.formState.oldValue });
      }

    });


    // Removes Stream Block at the Main page
    function disableStream(state) {
      clearInterval(interval1);

      function disable() {
        const streamBlock = document.querySelector(".tv-player-component"),
          asideHeaders = document.querySelector(".layout-column-two").querySelectorAll(".v5-section");
        if (streamBlock) {
          streamBlock.remove()
          if (asideHeaders && asideHeaders.length) {
            asideHeaders.forEach(e => {
              e.querySelector('[href*="/member"].v5-header-name') && e.remove();
              e.querySelector('[href*="/tv"].v5-header-name') && e.remove()
            }
            )
          }
        }
      }
      const isHome =
        window.location.href && window.location.href.includes("/home")
        || window.location.href === "https://chess.com"
        || window.location.href === "https://chess.com/";

      if (state && isHome) {
        interval1 = setInterval(disable, 200)
      } else {
        clearInterval(interval1);
      }
    }



    // Adds Hyperbullet option to Time selection
    function addHyperbullet(state) {
      clearInterval(interval2);

      function add() {
        const clickMoreBtn = document.querySelector(".toggle-custom-game-button")
        const hyperBulletBtn = document.querySelector('[data-cy="time-selector-category-30"')

        !hyperBulletBtn && clickMoreBtn?.innerText == "More Time Controls" && clickMoreBtn.click()
      }

      const isGame =
        window.location.href && window.location.href.includes("/play/")
        || window.location.href && window.location.href.includes("/game/")

      if (state && isGame) {
        interval2 = setInterval(add, 20)
      } else if (!state) {
        const clickMoreBtn = document.querySelector(".toggle-custom-game-button");
        clickMoreBtn?.innerText == "Fewer Time Controls" && clickMoreBtn.click()
        clearInterval(interval2);
      }
    }



    function generateCoordinates(isFlipped) {
      // Create the SVG element
      let svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      let current_class = isFlipped ? "coordinates_inj coordinates_inj__flipped" : "coordinates_inj coordinates_inj__normal";
      svg.setAttribute('version', '1.1');
      svg.setAttribute('class', current_class);
      svg.setAttribute('viewBox', '0 0 100 100');

      // Create the 'g' elements
      for (let i = 0; i < 8; i++) {
        let g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        // Include empty text element at the beginning for even rows
        if (i % 2 !== 0) {
          let emptyText = document.createElement('text');
          emptyText.setAttribute('font-size', '0');
          emptyText.setAttribute('transform', 'matrix(1 0 0 1 0 0)');
          g.appendChild(emptyText);
        }
        for (let j = 7; j >= 0; j--) {
          let text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('transform', 'matrix(1 0 0 1 ' + (8.1 + i * 12.4) + ' ' + (11.5 + j * 12.4) + ')');
          text.setAttribute('font-size', '3.4px');

          // If board is flipped then reverse only values
          if (isFlipped) {
            text.textContent = String.fromCharCode(104 - i) + (j + 1);
          } else {
            text.textContent = String.fromCharCode(97 + i) + (8 - j);
          }
          g.appendChild(text);
        }
        svg.appendChild(g);
      }
      return svg
    }


    // Adds Concrete Coordinates to each square
    // & flips it if board is on black side
    function addConcCoordinates(state) {
      clearInterval(interval3);

      async function changeCoordinates() {
        const board = document.getElementById('board') || document.getElementById('board-single');
        if (board && board.querySelector(".coordinates"))
          board.querySelector(".coordinates").style.opacity = "0"

        if (!board?.querySelector(".coordinates_inj")) {
          const coordinates = generateCoordinates();
          const coordinates_flipped = generateCoordinates(true);

          // Append the SVG elements to the 'board' element. Both flipped & not
          board.appendChild(coordinates);
          board.appendChild(coordinates_flipped);
        }

        // Color coordinates based on the current board theme (if css var's not accessible)
        if (false && !board?.querySelector(".coordinates_inj__colored")) {
          await new Promise(r => setTimeout(r, 20));
          const color1 = getComputedStyle(document.querySelector(".coordinates").querySelectorAll("text")[0]).fill;
          const color2 = getComputedStyle(document.querySelector(".coordinates").querySelectorAll("text")[1]).fill;
          setOrRemoveStylesOfItemLocal(`.coordinates_inj text {fill: ${color2}!important;} .coordinates_inj text:nth-child(2n) {fill: ${color1}!important;} `, state, "coor_each__local")
          board?.querySelector(".coordinates_inj").classList.add("coordinates_inj__colored")
        }
      }


      const isGame =
        window.location.href && window.location.href.includes("/play/")
        || window.location.href && window.location.href.includes("/game/");

      // Keep searching if state & isGame
      if (state && isGame) {
        interval3 = setInterval(changeCoordinates, 20)
      }
      // Else, if not state reverse changes & clear
      else if (!state) {
        clearInterval(interval3);
        const board = document.getElementById('board') || document.getElementById('board-single');
        if (board?.querySelector(".coordinates")) {
          board.querySelector(".coordinates").style.display = "block"
          board.querySelector(".coordinates").style.opacity = "1"
          board.querySelectorAll(".coordinates_inj").forEach(e => e.remove())
        }
      }
    }

    function addFullscreen(state) {
      if (state) {
        let isFullscreen = false;
        const fullscreenBlock = document.createElement("div")
        fullscreenBlock.innerHTML = `<button class="fullscreen_pgl">Enter Full Screen</button><style>.fullscreen_pgl {position: fixed;bottom: 10px;right: 10px;z-index: 10; border: none; padding: 4px 5px; background-color: rgb(128, 128, 128, 0.5); border-radius: 4px; color: white;}</style>`;

        function enterFullScreen(element) {
          if (element.requestFullscreen) {
            element.requestFullscreen();
          } else if (element.mozRequestFullScreen) {
            element.mozRequestFullScreen();     // Firefox
          } else if (element.webkitRequestFullscreen) {
            element.webkitRequestFullscreen();  // Safari
          } else if (element.msRequestFullscreen) {
            element.msRequestFullscreen();      // IE/Edge
          }
        };

        function exitFullscreen() {
          if (document.exitFullscreen && document.fullscreenElement) {
            document?.exitFullscreen();
          } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          }
        };

        function onEscPressedEscape() {
          const btn = document.querySelector(".fullscreen_pgl");
          if (!document.fullscreenElement && isFullscreen) {
            btn.innerHTML = "Enter Full Screen"
            exitFullscreen(document.documentElement)
            isFullscreen = false;
          }
        }

        function onFullscreen() {
          const btn = document.querySelector(".fullscreen_pgl");
          if (isFullscreen) {
            btn.innerHTML = "Enter Full Screen"
            exitFullscreen();
          } else {
            btn.innerHTML = "Exit Full Screen"
            enterFullScreen(document.documentElement)
          }
          isFullscreen = !isFullscreen;
        }

        fullscreenBlock.addEventListener("click", onFullscreen, false)
        !document.querySelector(".fullscreen_pgl") && document.querySelector("body").appendChild(fullscreenBlock)
        document.addEventListener("fullscreenchange", onEscPressedEscape, false)
      } else {
        document.querySelectorAll(".fullscreen_pgl")?.forEach(e => e.remove())
      }
    }

    // Reloads page when you're disconnected popup appear. Both manual or automatic
    function showConnectButtonOrReload(manual, automatic) {
      clearInterval(interval0);

      function reloadPage() {
        location.reload()
        window.location.href = window.location.href;
      }

      function tryToFind() {
        const parents = document.querySelectorAll(".alerts-alert");
        parents.forEach(parent => {
          if (parent.innerText.includes("refresh the page")) {

            if (manual || automatic) {
              if (!parent.querySelector(".reload_pgdl")) {
                console.log("[ChessHelper]: Founded reload popup. Adding button.");
                const reloadBtn = document.createElement("div")
                reloadBtn.innerHTML = `<button class="reload_pgdl">Click to Reload</button><style>.reload_pgdl {order: 1} .alerts-info {display: flex; align-items: center} .alerts-close {order: 2}</style>`;
                reloadBtn.addEventListener("click", reloadPage, false);
                parent.appendChild(reloadBtn)
              }
            }
            if (automatic) {

            }
          }
        })
      }

      // Keep searching if at least any mode. Otherways clean
      if (manual || automatic) {
        interval0 = setInterval(tryToFind, 200)
      }
      else {
        document.querySelector(".reload_pgdl")?.remove();
        clearInterval(interval0);
      }
    }

    let isInit = false;
    function getCurrentState(oldState) {

      browser_cr.storage.local.get("formState", async (result) => {
        // Checks if extension is disabled or not
        const state = result.formState.disabled ? { show_aside: true } : result.formState;

        setTheme(state.theme);
        setFont(state.font);
        setPieces(state.pieces, oldState.pieces, isInit);
        setBoard(state.board, oldState.board, isInit);

        // Set init, appear 
        if (!isInit) {
          isInit = true;
          setTimeout(() => {
            document.getElementById("board_l3_appear")?.remove();
          }, 200);
        }


        //Reload if disabled prop changes & its canvas
        if (oldState?.disabled == true
          && result?.formState?.disabled == false
          && typeof oldState?.disabled == "boolean"
          && typeof result?.formState?.disabled == "boolean") {
          locReloadIfCanvas();
        }


        // To prevent layout bouncing
        if (document?.body?.style?.transition)
          document.body.style.transition = "all 0s!important";
        if (document?.documentElement?.style?.opacity)
          document.documentElement.style.opacity = 1;



        // Styles setters
        setOrRemoveStylesOfItem("/assets/graphs/coor_each.css", state.coor_each, "coor_each");
        setOrRemoveStylesOfItem("/assets/graphs/block_images.css", state.block_images, "block_images");
        setOrRemoveStylesOfItem("/assets/graphs/disable_aboutme.css", state.disable_aboutme, "disable_aboutme");
        setOrRemoveStylesOfItem("/assets/graphs/board_100vh.css", state.board_100vh, "board_100vh");
        setOrRemoveStylesOfItem("/assets/graphs/aside_hide.css", !state.show_aside, "aside_hide");
        setOrRemoveStylesOfItem("/assets/graphs/aside_smaller.css", state.show_aside__smaller, "aside_smaller");
        setOrRemoveStylesOfItem("/assets/graphs/aside_grayscale.css", state.show_aside__grayscale, "aside_grayscale");
        setOrRemoveStylesOfItem("/assets/graphs/hide_evaluation.css", state.hide_evaluation, "hide_evaluation");
        setOrRemoveStylesOfItem("/assets/graphs/add_hyperbullet.css", state.add_hyperbullet, "add_hyperbullet");
        setOrRemoveStylesOfItem("/assets/graphs/coor_bigger.css", state.coor_bigger, "coor_bigger");
        setOrRemoveStylesOfItem("/assets/graphs/bigger_controls.css", state.bigger_controls, "bigger_controls");
        setOrRemoveStylesOfItem("/assets/graphs/disable_cursor.css", state.disable_cursor, "disable_cursor");
        setOrRemoveStylesOfItem("/assets/graphs/disable_chat.css", state.disable_chat, "disable_chat");
        setOrRemoveStylesOfItem("/assets/graphs/disable_chat_unless.css", state.disable_chat_unless, "disable_chat_unless");
        // setOrRemoveStylesOfItem( state.reload_disconnect, "reload_disconnect");
        setOrRemoveStylesOfItem("/assets/graphs/single_resign.css", state.single_resign, "single_resign");
        setOrRemoveStylesOfItem("/assets/graphs/coor_each__less.css", state.coor_each__less, "coor_each__less");
        setOrRemoveStylesOfItem("/assets/graphs/focus_mode.css", state.focus_mode, "focus_mode");


        addConcCoordinates(state.coor_each)
        disableStream(state.disable_stream);
        addHyperbullet(state.add_hyperbullet);
        addFullscreen(state.add_fullscreen);
        collapseAside(state.board_100vh);
        showConnectButtonOrReload(state.reload_disconnect_1, state.reload_disconnect_2)
        setOrRemoveStylesOfItem( state.square_shaped, "square_shaped");

      });
    }

    function updateVisuals() {
      setOrRemoveStylesOfItemLocal(`.coordinates_inj {opacity: 0;} .coordinates_inj__flipped {display: none} #board-single, #board {transition: opacity 200ms ease 50ms}`, true, "BASE_STYLES");
      setOrRemoveStylesOfItemLocal(`#board-single, #board {opacity: 0!important; transition: opacity 0ms linear 0ms!important}`, true, "board_l3_appear");
    }

    //Init get state and do delay
    splashScreenDelay(0);
    document.addEventListener("DOMContentLoaded", getCurrentState, false);
    document.addEventListener("DOMContentLoaded", updateVisuals, false);

  })();
})(this);



// ---- Donate popup ---- //
// Replace everything from this line to the end of your content script with this file.

/**
 * Donate popup v2.
 *
 * - Lives in a Shadow DOM, so Chess.com CSS and your theme CSS can't break it.
 * - The amount picker is a strip of board squares: pawn / knight / rook / queen.
 *   The selected amount updates the PayPal link and the button text.
 * - After a donate click the card switches to a thank-you view.
 * - Timing / storage logic is the same as before (test mode left untouched).
 */
(() => {
  "use strict";
  (() => {
    let APPEAR_TIMEOUT = 4 * 1000 * 60;
    let MAX_CLOSE_COUNT = 12;

    // TEST MODE (unchanged): delete these two lines for production.
    // APPEAR_TIMEOUT = 2000;
    // MAX_CLOSE_COUNT = 500;

    // ---------------------------------------------------------------- config
    const PAYPAL_BUTTON_ID = "HWFQXM25U8XWU"; // hosted PayPal donate button
    const KOFI_URL = "https://ko-fi.com/patrykjaworski";
    const MORE_URL = "https://github.com/chesshelper/ChessHelper/blob/main/README.md";

    // One tier per piece. \uFE0E forces the plain-text glyph (no emoji rendering).
    const DEFAULT_AMOUNT = 5;
    const TIERS = [
      { piece: "\u265F\uFE0E", amount: 3 },  // pawn
      { piece: "\u265E\uFE0E", amount: 5 },  // knight
      { piece: "\u265C\uFE0E", amount: 10 }, // rook
      { piece: "\u265B\uFE0E", amount: 20 }, // queen
    ];

    // Hosted button + the selected amount.
    const paypalUrl = (amount) =>
      "https://www.paypal.com/donate/?hosted_button_id=" + PAYPAL_BUTTON_ID +
      "&amount=" + amount;

    // ---------------------------------------------------------- translations
    // {amount} in "cta" is replaced with e.g. $5. Missing keys fall back to English.
    const supported_languages = ["en", "de", "es", "pl", "uk", "sv", "ar", "be", "ru", "fr", "hi", "ja", "nl", "zh", "pt"];
    let current_lang = "en";
    const translations = {
      en: {
        title: "Love your Chess.com setup? Help keep ChessHelper free.",
        body: "Built by two friends, free for everyone. Your support funds new customization options, distraction-free modes and updates for every device.",
        perks: "Supporters also get a unique donor badge, priority access to new features and a vote on future updates.",
        pick: "Choose an amount",
        cta: "Donate {amount} with PayPal",
        kofi: "or support on Ko-fi",
        later: "Maybe later",
        more: "About the project",
        thanks_title: "Thank you!",
        thanks_body: "Your checkout page opened in a new tab. Every step we take to make Chess.com better is powered by users like you.",
        close: "Close"
      },
      pl: {
        title: "Podoba Ci się Twój Chess.com? Pomóż utrzymać ChessHelper za darmo.",
        body: "Tworzymy go z przyjacielem i jest darmowy dla wszystkich. Twoje wsparcie finansuje nowe opcje personalizacji, tryby bez rozpraszaczy i aktualizacje na każdym urządzeniu.",
        perks: "Wspierający dostają też unikalną odznakę darczyńcy, priorytetowy dostęp do nowych funkcji i głos w sprawie przyszłych aktualizacji.",
        pick: "Wybierz kwotę",
        cta: "Wesprzyj {amount} przez PayPal",
        kofi: "albo wesprzyj na Ko-fi",
        later: "Może później",
        more: "O projekcie",
        thanks_title: "Dziękujemy!",
        thanks_body: "Strona płatności otworzyła się w nowej karcie. Każdy krok ku lepszemu Lichessowi jest możliwy dzięki takim osobom jak Ty.",
        close: "Zamknij"
      },
      de: {
        title: "Gefällt dir dein Chess.com? Hilf mit, ChessHelper kostenlos zu halten.",
        body: "Von zwei Freunden gebaut, kostenlos für alle. Deine Unterstützung finanziert neue Anpassungsoptionen, ablenkungsfreie Modi und Updates für jedes Gerät.",
        perks: "Unterstützer erhalten außerdem ein einzigartiges Spenderabzeichen, vorrangigen Zugang zu neuen Funktionen und ein Mitspracherecht bei künftigen Updates.",
        pick: "Betrag wählen",
        cta: "{amount} mit PayPal spenden",
        kofi: "oder auf Ko-fi unterstützen",
        later: "Vielleicht später",
        more: "Mehr zum Projekt",
        thanks_title: "Danke dir!",
        thanks_body: "Die Zahlungsseite hat sich in einem neuen Tab geöffnet. Jeder Schritt, Chess.com besser zu machen, wird von Nutzern wie dir getragen.",
        close: "Schließen"
      },
      es: {
        title: "¿Te gusta tu Chess.com? Ayúdanos a mantener ChessHelper gratis.",
        body: "Creado por dos amigos y gratis para todos. Tu apoyo financia nuevas opciones de personalización, modos sin distracciones y actualizaciones para cada dispositivo.",
        perks: "Quienes apoyan también reciben una insignia única de donante, acceso prioritario a nuevas funciones y voto en las próximas actualizaciones.",
        pick: "Elige una cantidad",
        cta: "Donar {amount} con PayPal",
        kofi: "o apoya en Ko-fi",
        later: "Quizá más tarde",
        more: "Sobre el proyecto",
        thanks_title: "¡Gracias!",
        thanks_body: "La página de pago se abrió en una pestaña nueva. Cada paso que damos para mejorar Chess.com es posible gracias a usuarios como tú.",
        close: "Cerrar"
      },
      fr: {
        title: "Tu aimes ton Chess.com ? Aide-nous à garder ChessHelper gratuit.",
        body: "Créé par deux amis, gratuit pour tous. Ton soutien finance de nouvelles options de personnalisation, des modes sans distraction et des mises à jour pour chaque appareil.",
        perks: "Les soutiens reçoivent aussi un badge de donateur unique, un accès prioritaire aux nouvelles fonctionnalités et un vote sur les futures mises à jour.",
        pick: "Choisis un montant",
        cta: "Donner {amount} avec PayPal",
        kofi: "ou soutiens-nous sur Ko-fi",
        later: "Peut-être plus tard",
        more: "À propos du projet",
        thanks_title: "Merci !",
        thanks_body: "La page de paiement s'est ouverte dans un nouvel onglet. Chaque étape pour améliorer Chess.com est rendue possible par des utilisateurs comme toi.",
        close: "Fermer"
      },
      pt: {
        title: "Gosta do seu Chess.com? Ajude a manter o ChessHelper gratuito.",
        body: "Criado por dois amigos e gratuito para todos. Seu apoio financia novas opções de personalização, modos sem distrações e atualizações para cada dispositivo.",
        perks: "Quem apoia também recebe um distintivo exclusivo de doador, acesso prioritário a novos recursos e voto nas próximas atualizações.",
        pick: "Escolha um valor",
        cta: "Doar {amount} com PayPal",
        kofi: "ou apoie no Ko-fi",
        later: "Talvez depois",
        more: "Sobre o projeto",
        thanks_title: "Obrigado!",
        thanks_body: "A página de pagamento abriu em uma nova aba. Cada passo que damos para melhorar o Chess.com é possível graças a usuários como você.",
        close: "Fechar"
      },
      nl: {
        title: "Bevalt je Chess.com? Help ons ChessHelper gratis te houden.",
        body: "Gemaakt door twee vrienden, gratis voor iedereen. Jouw steun financiert nieuwe aanpassingsopties, afleidingsvrije modi en updates voor elk apparaat.",
        perks: "Supporters krijgen ook een unieke donateursbadge, voorrang op nieuwe functies en stemrecht over toekomstige updates.",
        pick: "Kies een bedrag",
        cta: "Doneer {amount} via PayPal",
        kofi: "of steun ons op Ko-fi",
        later: "Misschien later",
        more: "Over het project",
        thanks_title: "Dankjewel!",
        thanks_body: "De betaalpagina is geopend in een nieuw tabblad. Elke stap om Chess.com beter te maken is mogelijk dankzij gebruikers zoals jij.",
        close: "Sluiten"
      },
      sv: {
        title: "Gillar du din Chess.com? Hjälp oss hålla ChessHelper gratis.",
        body: "Skapat av två vänner, gratis för alla. Ditt stöd finansierar nya anpassningsalternativ, distraktionsfria lägen och uppdateringar för varje enhet.",
        perks: "Supportrar får också en unik donatormärkning, förtur till nya funktioner och rösträtt om framtida uppdateringar.",
        pick: "Välj ett belopp",
        cta: "Donera {amount} via PayPal",
        kofi: "eller stöd oss på Ko-fi",
        later: "Kanske senare",
        more: "Om projektet",
        thanks_title: "Tack!",
        thanks_body: "Betalningssidan öppnades i en ny flik. Varje steg vi tar för att göra Chess.com bättre drivs av användare som du.",
        close: "Stäng"
      },
      uk: {
        title: "Подобається твій Chess.com? Допоможи зберегти ChessHelper безкоштовним.",
        body: "Створено двома друзями й безкоштовно для всіх. Твоя підтримка фінансує нові параметри персоналізації, режими без відволікань і оновлення для кожного пристрою.",
        perks: "Ті, хто підтримує, також отримують унікальний значок донора, пріоритетний доступ до нових функцій і голос щодо майбутніх оновлень.",
        pick: "Обери суму",
        cta: "Підтримати на {amount} через PayPal",
        kofi: "або підтримати на Ko-fi",
        later: "Можливо, пізніше",
        more: "Про проєкт",
        thanks_title: "Дякуємо!",
        thanks_body: "Сторінка оплати відкрилась у новій вкладці. Кожен наш крок до кращого Chess.com став можливим завдяки таким користувачам, як ти.",
        close: "Закрити"
      },
      be: {
        title: "Падабаецца твой Chess.com? Дапамажы захаваць ChessHelper бясплатным.",
        body: "Створана двума сябрамі і бясплатна для ўсіх. Твая падтрымка фінансуе новыя налады персаналізацыі, рэжымы без адцягненняў і абнаўленні для кожнай прылады.",
        perks: "Тыя, хто падтрымлівае, таксама атрымліваюць унікальны значок донара, прыярытэтны доступ да новых функцый і голас па будучых абнаўленнях.",
        pick: "Абяры суму",
        cta: "Падтрымаць на {amount} праз PayPal",
        kofi: "або падтрымаць на Ko-fi",
        later: "Магчыма, пазней",
        more: "Пра праект",
        thanks_title: "Дзякуй!",
        thanks_body: "Старонка аплаты адкрылася ў новай укладцы. Кожны наш крок да лепшага Chess.com магчымы дзякуючы такім карыстальнікам, як ты.",
        close: "Закрыць"
      },
      ru: {
        title: "Нравится твой Chess.com? Помоги сохранить ChessHelper бесплатным.",
        body: "Сделано двумя друзьями и бесплатно для всех. Твоя поддержка финансирует новые настройки персонализации, режимы без отвлечений и обновления для каждого устройства.",
        perks: "Поддержавшие также получают уникальный значок донора, приоритетный доступ к новым функциям и голос по будущим обновлениям.",
        pick: "Выбери сумму",
        cta: "Поддержать на {amount} через PayPal",
        kofi: "или поддержать на Ko-fi",
        later: "Может быть, позже",
        more: "О проекте",
        thanks_title: "Спасибо!",
        thanks_body: "Страница оплаты открылась в новой вкладке. Каждый наш шаг к лучшему Chess.com возможен благодаря таким пользователям, как ты.",
        close: "Закрыть"
      },
      ar: {
        title: "هل تحب تجربتك على Lichess؟ ساعدنا في إبقاء ChessHelper مجانيًا.",
        body: "صنعه صديقان، وهو مجاني للجميع. دعمك يموّل خيارات تخصيص جديدة، وأوضاعًا خالية من التشتت، وتحديثات تعمل على كل جهاز.",
        perks: "يحصل الداعمون أيضًا على شارة متبرع فريدة، ووصول مبكر ذي أولوية للميزات الجديدة، وصوت في التحديثات القادمة.",
        pick: "اختر مبلغًا",
        cta: "تبرّع بـ {amount} عبر PayPal",
        kofi: "أو ادعمنا على Ko-fi",
        later: "ربما لاحقًا",
        more: "عن المشروع",
        thanks_title: "شكرًا لك!",
        thanks_body: "فُتحت صفحة الدفع في علامة تبويب جديدة. كل خطوة نخطوها لتحسين Chess.com تتم بفضل مستخدمين مثلك.",
        close: "إغلاق"
      },
      hi: {
        title: "क्या आपको अपना Chess.com पसंद है? ChessHelper को मुफ़्त रखने में मदद करें।",
        body: "दो दोस्तों द्वारा बनाया गया, सभी के लिए मुफ़्त। आपका सहयोग नए कस्टमाइज़ेशन विकल्पों, ध्यान भटकाने से मुक्त मोड और हर डिवाइस के लिए अपडेट में लगता है।",
        perks: "सहयोग करने वालों को एक विशिष्ट दानकर्ता बैज, नई सुविधाओं तक प्राथमिकता से पहुँच और भविष्य के अपडेट पर वोट भी मिलता है।",
        pick: "राशि चुनें",
        cta: "PayPal से {amount} दान करें",
        kofi: "या Ko-fi पर सहयोग करें",
        later: "शायद बाद में",
        more: "प्रोजेक्ट के बारे में",
        thanks_title: "धन्यवाद!",
        thanks_body: "भुगतान पेज नए टैब में खुल गया है। Chess.com को बेहतर बनाने का हमारा हर कदम आप जैसे उपयोगकर्ताओं की बदौलत है।",
        close: "बंद करें"
      },
      ja: {
        title: "カスタマイズしたLichess、気に入っていますか？ChessHelperを無料で続けるために応援をお願いします。",
        body: "親友と2人で作っていて、誰でも無料で使えます。いただいた支援は、新しいカスタマイズ機能、気が散らないモード、あらゆるデバイス向けのアップデートに使われます。",
        perks: "サポーターには、限定バッジ、新機能への優先アクセス、今後のアップデートへの投票権も用意しています。",
        pick: "金額を選ぶ",
        cta: "PayPalで{amount}を寄付",
        kofi: "またはKo-fiで応援",
        later: "あとで",
        more: "プロジェクトについて",
        thanks_title: "ありがとうございます！",
        thanks_body: "支払いページを新しいタブで開きました。Lichessをより良くする私たちの一歩一歩は、皆さまのおかげです。",
        close: "閉じる"
      },
      zh: {
        title: "喜欢你定制的 Chess.com 吗？帮我们让 ChessHelper 保持免费。",
        body: "由两位朋友打造，对所有人免费。你的支持将用于新的自定义选项、无干扰模式，以及适配每台设备的更新。",
        perks: "支持者还将获得独特的捐赠者徽章、新功能优先体验，以及为未来更新投票的权利。",
        pick: "选择金额",
        cta: "通过 PayPal 捐赠 {amount}",
        kofi: "或在 Ko-fi 上支持我们",
        later: "以后再说",
        more: "关于项目",
        thanks_title: "谢谢你！",
        thanks_body: "付款页面已在新标签页中打开。我们让 Chess.com 变得更好的每一步，都离不开像你这样的用户。",
        close: "关闭"
      }
    };

    const browser_cr = typeof chrome !== "undefined" ? chrome : browser;

    function getTranslation() {
      const browser_lang = navigator?.language?.split("-")[0]?.toLowerCase() || "en";
      return supported_languages.indexOf(browser_lang) !== -1 ? browser_lang : "en";
    }
    current_lang = getTranslation();
    const t = { ...translations.en, ...translations[current_lang] };
    const isRtl = current_lang === "ar";

    // ----------------------------------------------------------------- icons
    const ICONS = {
      heart: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
      close: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
      cup: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3 6h13v6.5a5.5 5.5 0 0 1-5.5 5.5h-2A5.5 5.5 0 0 1 3 12.5V6z"/><path d="M16 7.5h1.5a3 3 0 0 1 0 6H16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 21h13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    };

    // ------------------------------------------------------------------ style
    // Palette is taken from the classic Chess.com "brown" board, so it feels native.
    const POPUP_CSS = `
:host { all: initial; display: block; position: fixed; top: 12px; right: 12px; z-index: 2147483647; color-scheme: dark; }
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }

.card {
  --bg: #221c17;
  --line: rgba(240, 217, 181, .14);
  --head: #f6ecd6;
  --body: #cdbfa5;
  --mute: #a0937f;
  --light: #f0d9b5;
  --dark: #b58863;
  --hl: #9bc700;
  --serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif;

  display: flex; flex-direction: column;
  width: 340px; max-width: calc(100vw - 24px); max-height: calc(100vh - 24px);
  background: var(--bg); color: var(--body);
  border: 1px solid var(--line); border-radius: 16px;
  box-shadow: 0 22px 56px rgba(0, 0, 0, .55);
  font: 14px/1.5 var(--sans);
  text-align: start;
  animation: enter .5s cubic-bezier(.2, .8, .2, 1) both;
}
@keyframes enter { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }

.top { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 12px 12px 0 20px; }
.card[dir="rtl"] .top { padding: 12px 20px 0 12px; }
.brand { display: flex; align-items: center; gap: 9px; font-size: 13px; font-weight: 600; color: var(--body); }
.logo { width: 22px; height: 22px; object-fit: contain; }
.x { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--mute); cursor: pointer; transition: background .15s, color .15s; }
.x:hover { background: rgba(240, 217, 181, .1); color: var(--head); }

.scroll { overflow-y: auto; scrollbar-width: thin; }
.view { padding: 14px 20px 18px; animation: fade .25s ease both; }

h2 { margin: 0 0 10px; font: 700 22px/1.2 var(--serif); color: var(--head); letter-spacing: -.005em; text-wrap: balance; }
p { margin: 0; }
.lead { font-size: 13.5px; line-height: 1.55; margin-bottom: 10px; }
.perks { font-size: 13px; line-height: 1.5; color: var(--mute); margin-bottom: 18px; }
.pick { font-size: 12.5px; color: var(--mute); margin-bottom: 8px; }

/* The amount picker: one rank of a board. Selected square gets Lichess' own highlight. */
.amounts { display: grid; grid-template-columns: repeat(4, 1fr); margin-bottom: 16px; }
.amt { display: block; padding: 0; border: 0; background: none; font: inherit; color: var(--mute); cursor: pointer; text-align: center; }
.amt:focus-visible { outline: 2px solid var(--hl); outline-offset: 3px; border-radius: 6px; }
.sq { position: relative; display: grid; place-items: center; aspect-ratio: 1; overflow: hidden; }
.amt:nth-child(odd) .sq { background: var(--light); }
.amt:nth-child(even) .sq { background: var(--dark); }
.amt:first-child .sq { border-start-start-radius: 10px; border-end-start-radius: 10px; }
.amt:last-child .sq { border-start-end-radius: 10px; border-end-end-radius: 10px; }
.sq::before { content: ""; position: absolute; inset: 0; background: var(--hl); opacity: 0; transition: opacity .15s; }
.amt:hover .sq::before { opacity: .2; }
.amt[aria-pressed="true"] .sq::before { opacity: .5; }
.g { position: relative; font: 36px/1 "Segoe UI Symbol", "Noto Sans Symbols 2", "Apple Symbols", "DejaVu Sans", sans-serif; color: #18120d; transition: transform .15s; }
.amt[aria-pressed="true"] .g { transform: scale(1.12); }
.pr { display: block; margin-top: 8px; font-size: 13.5px; font-weight: 600; font-variant-numeric: tabular-nums; transition: color .15s; }
.amt:hover .pr { color: var(--body); }
.amt[aria-pressed="true"] .pr { color: var(--head); font-weight: 700; text-decoration: underline; text-decoration-color: var(--hl); text-decoration-thickness: 2px; text-underline-offset: 4px; }

.cta { display: flex; align-items: center; justify-content: center; gap: 9px; width: 100%; padding: 14px 16px; border-radius: 10px; background: var(--light); color: #231a12; font: 700 15px/1.2 var(--sans); text-decoration: none; transition: background .15s, transform .1s; }
.cta:hover { background: #f8e8cb; }
.cta:active { transform: translateY(1px); }
.cta svg { flex: none; color: #b8372a; }
.cta:focus-visible, .kofi:focus-visible, .link:focus-visible, .x:focus-visible, .ghost:focus-visible { outline: 2px solid var(--hl); outline-offset: 2px; }

.kofi { display: flex; align-items: center; justify-content: center; gap: 7px; margin-top: 12px; color: var(--body); font-size: 13.5px; text-decoration: none; }
.kofi:hover { color: var(--head); text-decoration: underline; }

.foot { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; }
.link { padding: 2px 0; border: 0; background: none; font: inherit; font-size: 12.5px; color: var(--mute); text-decoration: none; cursor: pointer; }
.link:hover { color: var(--head); text-decoration: underline; }

.thanks { padding-top: 10px; padding-bottom: 22px; text-align: center; }
.thanks .big { display: block; margin: 0 auto 12px; width: 38px; height: 38px; color: #d5604f; }
.thanks .lead { margin-bottom: 18px; }
.ghost { padding: 11px 22px; border: 1px solid rgba(240, 217, 181, .3); border-radius: 10px; background: transparent; color: var(--head); font: 600 14px/1 var(--sans); cursor: pointer; transition: background .15s; }
.ghost:hover { background: rgba(240, 217, 181, .08); }

@media (prefers-reduced-motion: reduce) {
  .card, .view { animation: none; }
  .sq::before, .g, .cta, .pr { transition: none; }
}
`;

    // ------------------------------------------------------------------ popup
    const ctaText = (amount) => t.cta.replace("{amount}", () => '<bdi dir="ltr">$' + amount + "</bdi>");

    function createPopup(logoUrl, onDonate) {
      const host = document.createElement("div");
      host.id = "ext_show_dn";
      const root = host.attachShadow({ mode: "open" });

      const tiles = TIERS.map((tier) =>
        `<button type="button" class="amt" data-amount="${tier.amount}" aria-pressed="${tier.amount === DEFAULT_AMOUNT}">` +
        `<span class="sq" aria-hidden="true"><span class="g">${tier.piece}</span></span>` +
        `<span class="pr">$${tier.amount}</span></button>`
      ).join("");

      root.innerHTML = `
<style>${POPUP_CSS}</style>
<div class="card" role="dialog" aria-labelledby="dn-title" lang="${current_lang}" dir="${isRtl ? "rtl" : "ltr"}">
  <div class="top">
    <div class="brand"><img class="logo" src="${logoUrl}" alt=""><span>ChessHelper</span></div>
    <button type="button" class="x" data-close aria-label="${t.close}">${ICONS.close}</button>
  </div>

  <div class="scroll">
    <section class="view ask">
      <h2 id="dn-title">${t.title}</h2>
      <p class="lead">${t.body}</p>
      <p class="perks">${t.perks}</p>

      <p class="pick" id="dn-pick">${t.pick}</p>
      <div class="amounts" role="group" aria-labelledby="dn-pick">${tiles}</div>

      <a class="cta" data-donate target="_blank" rel="noopener noreferrer" href="${paypalUrl(DEFAULT_AMOUNT)}">${ICONS.heart}<span class="cta-label">${ctaText(DEFAULT_AMOUNT)}</span></a>
      <a class="kofi" data-donate target="_blank" rel="noopener noreferrer" href="${KOFI_URL}">${ICONS.cup}<span>${t.kofi}</span></a>

      <div class="foot">
        <button type="button" class="link" data-close>${t.later}</button>
        <a class="link" href="${MORE_URL}" target="_blank" rel="noopener noreferrer">${t.more}</a>
      </div>
    </section>

    <section class="view thanks" hidden>
      ${ICONS.heart.replace('width="18" height="18"', 'class="big"')}
      <h2>${t.thanks_title}</h2>
      <p class="lead">${t.thanks_body}</p>
      <button type="button" class="ghost" data-close>${t.close}</button>
    </section>
  </div>
</div>`;

      const $ = (sel) => root.querySelector(sel);
      const $$ = (sel) => root.querySelectorAll(sel);
      const cta = $(".cta");
      const ctaLabel = $(".cta-label");
      const close = () => host.remove();

      $$("[data-close]").forEach((el) => el.addEventListener("click", close));

      $$(".amt").forEach((btn) =>
        btn.addEventListener("click", () => {
          const amount = Number(btn.dataset.amount);
          $$(".amt").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          cta.href = paypalUrl(amount);
          ctaLabel.innerHTML = ctaText(amount);
        })
      );

      // Donate click: the link opens in a new tab as usual, and the card says thanks.
      $$("[data-donate]").forEach((el) =>
        el.addEventListener("click", () => {
          onDonate();
          $(".ask").hidden = true;
          $(".thanks").hidden = false;
        })
      );

      // Esc only while focus is inside the popup, so Chess.com shortcuts keep working.
      root.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });

      $(".logo").addEventListener("error", (e) => (e.target.style.display = "none"));

      return host;
    }

    // ------------------------------------------- show logic (unchanged / test mode)
    const initDonatePopup = () => {
      if (browser_cr?.storage?.local) {
        browser_cr.storage.local.get('closeDonateCount', function (data) {

          // set closeDonateCount if not defined
          if (!data.closeDonateCount && data.closeDonateCount !== 0) {
            browser_cr.storage.local.set({ 'closeDonateCount': 0 });
            data.closeDonateCount = 0;
          }

          if (!data.closeDonateCount || data.closeDonateCount < MAX_CLOSE_COUNT) {

            // Gets formState.disabled prop
            browser_cr.storage.local.get("formState", (result) => {

              const FOUR_DAYS_IN_MS = 5 * 24 * 60 * 60 * 1000;
              const isExtensionDisabled = result?.formState?.disabled;

              const isFourDaysLeftFromInstall = () => {
                return true; // test mode
                const timestamp = result?.formState?.timestamp;
                if (timestamp == null || isNaN(timestamp)) {
                  return true;
                }
                return (timestamp + FOUR_DAYS_IN_MS) < Date.now();
              };

              if (!isExtensionDisabled && isFourDaysLeftFromInstall()) {
                const logoUrl = browser_cr.runtime.getURL('assets/img/logo.svg');

                const appendPopup = () => {
                  if (document.getElementById("ext_show_dn")) return;

                  // Show one more time after a donate click
                  const onDonate = () => browser_cr.storage.local.set({ 'closeDonateCount': MAX_CLOSE_COUNT - 2 });

                  document.body.appendChild(createPopup(logoUrl, onDonate));

                  browser_cr.storage.local.set({ 'closeDonateCount': (isNaN(data.closeDonateCount) ? 0 : (data.closeDonateCount * 1)) + 1 });
                  if (typeof result?.formState?.theme === "string") {
                    browser_cr.storage.local.set({ formState: { ...result.formState, timestamp: Date.now() } });
                  }
                };

                setTimeout(appendPopup, APPEAR_TIMEOUT);
              }
            });
          }
        });
      }
    };

    document.addEventListener("DOMContentLoaded", initDonatePopup, false);

  })();
})(this);