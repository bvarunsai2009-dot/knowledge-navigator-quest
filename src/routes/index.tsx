import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/captured.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "StudyQuest · College chaduvu, game laaga!" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <div className={"studyquest-app"} {...({ "x-file-name": "Home", "x-line-number": "258", "x-column": "4", "x-component": "div", "x-id": "Home_258_4", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
          <ImportedHeader />
          <main className={"main-stage"} {...({ "x-file-name": "Home", "x-line-number": "272", "x-column": "6", "x-component": "main", "x-id": "Home_272_6", "x-dynamic": "false" } as any)}>
            <div style={{ opacity: "1", transform: "none" }} {...({ "x-file-name": "Home", "x-line-number": "275", "x-column": "12", "x-component": "div", "x-id": "Home_275_12", "x-dynamic": "false" } as any)}>
              <ImportedSectionMakeSyllabusyourSuperpower />
              <ImportedSectionChooseYourNextMove />
              <ImportedSectionTurnAnyTopicInto />
              <ImportedSectionAskChittiAnything />
            </div>
          </main>
        </div>
        <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
      </div>
    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"\x74op-hud"} data-testid="top-hud-bar" {...({ "x-file-name": "Home", "x-line-number": "259", "x-column": "6", "x-component": "header", "x-id": "Home_259_6", "x-dynamic": "false" } as any)}>
      <button className={"brand-lockup"} data-testid="studyquest-logo-button" {...({ "x-file-name": "Home", "x-line-number": "260", "x-column": "8", "x-component": "button", "x-id": "Home_260_8", "x-dynamic": "false" } as any)}>
        <span className={"brand-mark"} {...({ "x-file-name": "Home", "x-line-number": "261", "x-column": "10", "x-component": "span", "x-id": "Home_261_10", "x-dynamic": "false" } as any)}>✦</span>
        <span {...({ "x-file-name": "Home", "x-line-number": "261", "x-column": "47", "x-component": "span", "x-id": "Home_261_47", "x-dynamic": "false" } as any)}>
          <strong {...({ "x-column": "53", "x-component": "strong", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_261_53", "x-line-number": "261" } as any)}>StudyQuest</strong>
          <small {...({ "x-column": "80", "x-component": "small", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_261_80", "x-line-number": "261" } as any)}>College chaduvu, game laaga!</small>
        </span>
      </button>
      <div className={"hud-right"} {...({ "x-file-name": "Home", "x-line-number": "263", "x-column": "8", "x-component": "div", "x-id": "Home_263_8", "x-dynamic": "false" } as any)}>
        <div className={"hud-pill profile-pill"} data-testid="user-profile-pill" {...({ "x-file-name": "Home", "x-line-number": "264", "x-column": "10", "x-component": "div", "x-id": "Home_264_10", "x-dynamic": "false" } as any)}>
          <span className={"profile-avatar"} {...({ "x-file-name": "Home", "x-line-number": "264", "x-column": "81", "x-component": "span", "x-id": "Home_264_81", "x-dynamic": "false" } as any)}>C</span>
          <span className={"hide-mobile"} {...({ "x-file-name": "Home", "x-line-number": "264", "x-column": "122", "x-component": "span", "x-id": "Home_264_122", "x-dynamic": "false" } as any)}>
            <strong {...({ "x-column": "152", "x-component": "strong", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_264_152", "x-line-number": "264" } as any)}>Chaitanya</strong>
            <small {...({ "x-column": "178", "x-component": "small", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_264_178", "x-line-number": "264" } as any)}>CSE · 2nd year</small>
          </span>
          <b {...({ "x-column": "214", "x-component": "b", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_264_214", "x-line-number": "264", "x-source-editable": "false", "x-source-path": "level", "x-source-type": "state", "x-source-var": "progress" } as any)}>Lv <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "264", "x-column": "214", "x-component": "b", "x-id": "Home_264_214_expr1", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "level", "x-source-editable": "false" } as any)}>3</span></b>
        </div>
        <div className={"hud-pill xp-pill"} data-testid="xp-progress-counter" {...({ "x-file-name": "Home", "x-line-number": "265", "x-column": "10", "x-component": "div", "x-id": "Home_265_10", "x-dynamic": "false" } as any)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-flame"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "265", "x-column": "78", "x-component": "Flame", "x-id": "Home_265_78", "x-dynamic": "false" } as any)}>
            <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
          </svg>
          <span className={"hide-mobile"} {...({ "x-file-name": "Home", "x-line-number": "265", "x-column": "117", "x-component": "span", "x-id": "Home_265_117", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "xp", "x-source-editable": "false" } as any)}><span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "265", "x-column": "117", "x-component": "span", "x-id": "Home_265_117_expr0", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "xp", "x-source-editable": "false" } as any)}>400</span> / <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "265", "x-column": "117", "x-component": "span", "x-id": "Home_265_117_expr2", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "xp_to_next", "x-source-editable": "false" } as any)}>500</span> XP</span>
          <div className={"mini-progress"} {...({ "x-file-name": "Home", "x-line-number": "265", "x-column": "194", "x-component": "div", "x-id": "Home_265_194", "x-dynamic": "false" } as any)}>
            <i style={{ width: "80%" }} {...({ "x-column": "225", "x-component": "i", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_265_225", "x-line-number": "265" } as any)} />
          </div>
        </div>
        <div className={"hud-pill streak-pill"} data-testid="streak-counter" {...({ "x-file-name": "Home", "x-line-number": "266", "x-column": "10", "x-component": "div", "x-id": "Home_266_10", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "streak", "x-source-editable": "false" } as any)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-flame"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "266", "x-column": "77", "x-component": "Flame", "x-id": "Home_266_77", "x-dynamic": "false" } as any)}><path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" /></svg> 3 <span className={"hide-mobile"} {...({ "x-file-name": "Home", "x-line-number": "266", "x-column": "115", "x-component": "span", "x-id": "Home_266_115", "x-dynamic": "false" } as any)}>day streak</span></div>
        <div className={"hud-pill gems-pill"} data-testid="gem-counter" {...({ "x-file-name": "Home", "x-line-number": "267", "x-column": "10", "x-component": "div", "x-id": "Home_267_10", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "gems", "x-source-editable": "false" } as any)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-gem"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "267", "x-column": "72", "x-component": "Gem", "x-id": "Home_267_72", "x-dynamic": "false" } as any)}><path d="M10.5 3 8 9l4 13 4-13-2.5-6" /><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" /><path d="M2 9h20" /></svg> 135</div>
        <button className={"sound-toggle"} data-testid="sound-toggle-btn" aria-label="Mute sound" {...({ "x-file-name": "Home", "x-line-number": "268", "x-column": "10", "x-component": "button", "x-id": "Home_268_10", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-volume2 lucide-volume-2"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "268", "x-column": "175", "x-component": "Volume2", "x-id": "Home_268_175", "x-dynamic": "false" } as any)}>
            <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
            <path d="M16 9a5 5 0 0 1 0 6" />
            <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function ImportedSectionMakeSyllabusyourSuperpower() {
  return (
    <section className={"dashboard-intro"} data-testid="dashboard-intro" {...({ "x-file-name": "Home", "x-line-number": "276", "x-column": "14", "x-component": "section", "x-id": "Home_276_14", "x-dynamic": "false" } as any)}>
      <div {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "16", "x-component": "div", "x-id": "Home_277_16", "x-dynamic": "false" } as any)}>
        <p className={"eyebrow orange"} {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "21", "x-component": "p", "x-id": "Home_277_21", "x-dynamic": "false" } as any)}>YOUR LEARNING WORLD · UNIT 01</p>
        <h1 {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "84", "x-component": "h1", "x-id": "Home_277_84", "x-dynamic": "false" } as any)}>Make syllabus<br {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "101", "x-component": "br", "x-id": "Home_277_101", "x-dynamic": "false" } as any)} /><span {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "107", "x-component": "span", "x-id": "Home_277_107", "x-dynamic": "false" } as any)}>your superpower.</span></h1>
        <p className={"intro-copy"} {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "141", "x-component": "p", "x-id": "Home_277_141", "x-dynamic": "false" } as any)}>Tiny missions. Real concepts. Zero boring lectures.<br {...({ "x-file-name": "Home", "x-line-number": "277", "x-column": "218", "x-component": "br", "x-id": "Home_277_218", "x-dynamic": "false" } as any)} /><strong {...({ "x-column": "224", "x-component": "strong", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_277_224", "x-line-number": "277" } as any)}>Today’s vibe:</strong> crack a Data Structures boss level.</p>
      </div>
      <div className={"intro-sidekick"} {...({ "x-file-name": "Home", "x-line-number": "278", "x-column": "16", "x-component": "div", "x-id": "Home_278_16", "x-dynamic": "false" } as any)}>
        <div className={"mascot-wrap "} data-testid="chitti-mascot" {...({ "x-file-name": "StudyMascot", "x-line-number": "16", "x-column": "4", "x-component": "div", "x-id": "StudyMascot_16_4", "x-dynamic": "false" } as any)}>
          <div className={"mascot-orb"} style={{ transform: "translateY(-4.34248px)" }} {...({ "x-file-name": "StudyMascot", "x-line-number": "17", "x-column": "6", "x-component": "div", "x-id": "StudyMascot_17_6", "x-dynamic": "false" } as any)}>
            <div className={"mascot-antenna"} {...({ "x-file-name": "StudyMascot", "x-line-number": "22", "x-column": "8", "x-component": "div", "x-id": "StudyMascot_22_8", "x-dynamic": "false" } as any)}>
              <span {...({ "x-file-name": "StudyMascot", "x-line-number": "22", "x-column": "40", "x-component": "span", "x-id": "StudyMascot_22_40", "x-dynamic": "false" } as any)} />
            </div>
            <div className={"mascot-face"} {...({ "x-file-name": "StudyMascot", "x-line-number": "23", "x-column": "8", "x-component": "div", "x-id": "StudyMascot_23_8", "x-dynamic": "false" } as any)}>
              <div className={"mascot-eye mascot-eye-normal"} {...({ "x-file-name": "StudyMascot", "x-line-number": "24", "x-column": "10", "x-component": "div", "x-id": "StudyMascot_24_10", "x-dynamic": "false" } as any)} />
              <div className={"mascot-eye mascot-eye-normal"} {...({ "x-file-name": "StudyMascot", "x-line-number": "25", "x-column": "10", "x-component": "div", "x-id": "StudyMascot_25_10", "x-dynamic": "false" } as any)} />
              <div className={"mascot-mouth"} {...({ "x-file-name": "StudyMascot", "x-line-number": "26", "x-column": "10", "x-component": "div", "x-id": "StudyMascot_26_10", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>⌣</div>
            </div>
            <div className={"mascot-ear mascot-ear-left"} {...({ "x-file-name": "StudyMascot", "x-line-number": "28", "x-column": "8", "x-component": "div", "x-id": "StudyMascot_28_8", "x-dynamic": "false" } as any)} />
            <div className={"mascot-ear mascot-ear-right"} {...({ "x-file-name": "StudyMascot", "x-line-number": "29", "x-column": "8", "x-component": "div", "x-id": "StudyMascot_29_8", "x-dynamic": "false" } as any)} />
            <div className={"mascot-badge"} {...({ "x-file-name": "StudyMascot", "x-line-number": "30", "x-column": "8", "x-component": "div", "x-id": "StudyMascot_30_8", "x-dynamic": "false" } as any)}>CQ</div>
          </div>
          <div className={"mascot-bubble"} data-testid="mascot-speech-bubble" {...({ "x-file-name": "StudyMascot", "x-line-number": "32", "x-column": "6", "x-component": "div", "x-id": "StudyMascot_32_6", "x-dynamic": "false" } as any)}>
            <span className={"mascot-bubble-label"} {...({ "x-file-name": "StudyMascot", "x-line-number": "33", "x-column": "8", "x-component": "span", "x-id": "StudyMascot_33_8", "x-dynamic": "false" } as any)}><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-sparkles"} aria-hidden="true" {...({ "x-file-name": "StudyMascot", "x-line-number": "33", "x-column": "46", "x-component": "Sparkles", "x-id": "StudyMascot_33_46", "x-dynamic": "false" } as any)}><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></svg> Chitti says</span>
            <p {...({ "x-file-name": "StudyMascot", "x-line-number": "34", "x-column": "8", "x-component": "p", "x-id": "StudyMascot_34_8", "x-dynamic": "true", "x-source-type": "prop", "x-source-var": "message", "x-source-editable": "false" } as any)}>Namaste guru! Ready for a tiny win today?</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionChooseYourNextMove() {
  return (
    <section className={"dashboard-grid"} {...({ "x-file-name": "Home", "x-line-number": "281", "x-column": "14", "x-component": "section", "x-id": "Home_281_14", "x-dynamic": "false" } as any)}>
      <div className={"quest-map-panel"} data-testid="quest-map-panel" {...({ "x-file-name": "Home", "x-line-number": "282", "x-column": "16", "x-component": "div", "x-id": "Home_282_16", "x-dynamic": "false" } as any)}>
        <div className={"panel-heading"} {...({ "x-file-name": "Home", "x-line-number": "283", "x-column": "18", "x-component": "div", "x-id": "Home_283_18", "x-dynamic": "false" } as any)}>
          <div {...({ "x-file-name": "Home", "x-line-number": "283", "x-column": "49", "x-component": "div", "x-id": "Home_283_49", "x-dynamic": "false" } as any)}>
            <p className={"eyebrow sky"} {...({ "x-file-name": "Home", "x-line-number": "283", "x-column": "54", "x-component": "p", "x-id": "Home_283_54", "x-dynamic": "false" } as any)}>DATA STRUCTURES KINGDOM</p>
            <h2 {...({ "x-file-name": "Home", "x-line-number": "283", "x-column": "108", "x-component": "h2", "x-id": "Home_283_108", "x-dynamic": "false" } as any)}>Choose your next move</h2>
          </div>
          <span className={"map-counter"} {...({ "x-file-name": "Home", "x-line-number": "283", "x-column": "144", "x-component": "span", "x-id": "Home_283_144", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "completed_missions.length", "x-source-editable": "false" } as any)}><span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "283", "x-column": "144", "x-component": "span", "x-id": "Home_283_144_expr0", "x-dynamic": "true", "x-source-type": "state", "x-source-var": "progress", "x-source-path": "completed_missions.length", "x-source-editable": "false" } as any)}>1</span>/3 cleared</span>
        </div>
        <div className={"quest-path"} data-testid="quest-path" {...({ "x-file-name": "Home", "x-line-number": "284", "x-column": "18", "x-component": "div", "x-id": "Home_284_18", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
          <div className={"quest-node-wrap"} {...({ "x-file-name": "Home", "x-line-number": "288", "x-column": "29", "x-component": "div", "x-id": "Home_288_29", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
            <button className={"quest-node is-done "} data-testid="quest-card-stack-lifo" tabIndex={0} {...({ "x-file-name": "Home", "x-line-number": "289", "x-column": "24", "x-component": "button", "x-id": "Home_289_24", "x-dynamic": "false" } as any)}>
              <span className={"quest-node-icon"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "26", "x-component": "span", "x-id": "Home_290_26", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-check"} aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className={"quest-node-copy"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "184", "x-component": "span", "x-id": "Home_290_184", "x-dynamic": "false" } as any)}>
                <small {...({ "x-column": "218", "x-component": "small", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_218", "x-line-number": "290", "x-source-editable": "false", "x-source-type": "computed" } as any)}>MISSION <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr1", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>1</span> · <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr3", "x-dynamic": "true", "x-source-type": "static-imported", "x-source-var": "quests", "x-source-path": "difficulty", "x-source-editable": "false", "x-array-var": "quests", "x-array-item-param": "mission" } as any)}>Starter</span></small>
                <strong {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "275", "x-component": "strong", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_275", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "title", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>Wedding Buffet Plate Stack</strong>
                <em {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "307", "x-component": "em", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_307", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "tag", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>LIFO ante plates row!</em>
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-chevron-right quest-arrow"} aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className={"path-line path-complete"} {...({ "x-file-name": "Home", "x-line-number": "292", "x-column": "54", "x-component": "div", "x-id": "Home_292_54", "x-dynamic": "false" } as any)}>
              <span {...({ "x-file-name": "Home", "x-line-number": "292", "x-column": "116", "x-component": "span", "x-id": "Home_292_116", "x-dynamic": "false" } as any)} />
            </div>
          </div>
          <div className={"quest-node-wrap"} {...({ "x-file-name": "Home", "x-line-number": "288", "x-column": "29", "x-component": "div", "x-id": "Home_288_29", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
            <button className={"quest-node  "} data-testid="quest-card-queue-fifo" tabIndex={0} {...({ "x-file-name": "Home", "x-line-number": "289", "x-column": "24", "x-component": "button", "x-id": "Home_289_24", "x-dynamic": "false" } as any)}>
              <span className={"quest-node-icon"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "26", "x-component": "span", "x-id": "Home_290_26", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-list-ordered"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "94", "x-column": "37", "x-component": "ListOrdered", "x-id": "Home_94_37", "x-dynamic": "false" } as any)}>
                  <path d="M11 5h10" />
                  <path d="M11 12h10" />
                  <path d="M11 19h10" />
                  <path d="M4 4h1v5" />
                  <path d="M4 9h2" />
                  <path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />
                </svg>
              </span>
              <span className={"quest-node-copy"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "184", "x-component": "span", "x-id": "Home_290_184", "x-dynamic": "false" } as any)}>
                <small {...({ "x-column": "218", "x-component": "small", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_218", "x-line-number": "290", "x-source-editable": "false", "x-source-type": "computed" } as any)}>MISSION <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr1", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>2</span> · <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr3", "x-dynamic": "true", "x-source-type": "static-imported", "x-source-var": "quests", "x-source-path": "difficulty", "x-source-editable": "false", "x-array-var": "quests", "x-array-item-param": "mission" } as any)}>Warm-up</span></small>
                <strong {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "275", "x-component": "strong", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_275", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "title", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>RTC Bus Ticket Queue</strong>
                <em {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "307", "x-component": "em", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_307", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "tag", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>FIFO ante bus stand line!</em>
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-chevron-right quest-arrow"} aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className={"path-line "} {...({ "x-file-name": "Home", "x-line-number": "292", "x-column": "54", "x-component": "div", "x-id": "Home_292_54", "x-dynamic": "false" } as any)}>
              <span {...({ "x-file-name": "Home", "x-line-number": "292", "x-column": "116", "x-component": "span", "x-id": "Home_292_116", "x-dynamic": "false" } as any)} />
            </div>
          </div>
          <div className={"quest-node-wrap"} {...({ "x-file-name": "Home", "x-line-number": "288", "x-column": "29", "x-component": "div", "x-id": "Home_288_29", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
            <button className={"quest-node  is-locked"} data-testid="quest-card-binary-search" disabled tabIndex={0} {...({ "x-file-name": "Home", "x-line-number": "289", "x-column": "24", "x-component": "button", "x-id": "Home_289_24", "x-dynamic": "false" } as any)}>
              <span className={"quest-node-icon"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "26", "x-component": "span", "x-id": "Home_290_26", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-lock-keyhole"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "70", "x-component": "LockKeyhole", "x-id": "Home_290_70", "x-dynamic": "true", "x-source-type": "external", "x-source-var": "quests", "x-source-editable": "false", "x-array-var": "quests", "x-array-item-param": "mission" } as any)}>
                  <circle cx="12" cy="16" r="1" />
                  <rect x="3" y="10" width="18" height="12" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              </span>
              <span className={"quest-node-copy"} {...({ "x-file-name": "Home", "x-line-number": "290", "x-column": "184", "x-component": "span", "x-id": "Home_290_184", "x-dynamic": "false" } as any)}>
                <small {...({ "x-column": "218", "x-component": "small", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_218", "x-line-number": "290", "x-source-editable": "false", "x-source-type": "computed" } as any)}>MISSION <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr1", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>3</span> · <span data-ve-dynamic="true" style={{ display: "contents" }} {...({ "x-excluded": "true", "x-file-name": "Home", "x-line-number": "290", "x-column": "218", "x-component": "small", "x-id": "Home_290_218_expr3", "x-dynamic": "true", "x-source-type": "static-imported", "x-source-var": "quests", "x-source-path": "difficulty", "x-source-editable": "false", "x-array-var": "quests", "x-array-item-param": "mission" } as any)}>Boss level</span></small>
                <strong {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "275", "x-component": "strong", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_275", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "title", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>Dictionary Page Flip</strong>
                <em {...({ "x-array-item-param": "mission", "x-array-var": "quests", "x-column": "307", "x-component": "em", "x-dynamic": "true", "x-file-name": "Home", "x-id": "Home_290_307", "x-line-number": "290", "x-source-editable": "false", "x-source-path": "tag", "x-source-type": "static-imported", "x-source-var": "quests" } as any)}>Half-half ga search chey!</em>
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-chevron-right quest-arrow"} aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <aside className={"achievements-panel"} data-testid="achievements-panel" {...({ "x-file-name": "Home", "x-line-number": "298", "x-column": "16", "x-component": "aside", "x-id": "Home_298_16", "x-dynamic": "false" } as any)}>
        <div className={"panel-heading"} {...({ "x-file-name": "Home", "x-line-number": "299", "x-column": "18", "x-component": "div", "x-id": "Home_299_18", "x-dynamic": "false" } as any)}>
          <div {...({ "x-file-name": "Home", "x-line-number": "299", "x-column": "49", "x-component": "div", "x-id": "Home_299_49", "x-dynamic": "false" } as any)}>
            <p className={"eyebrow berry"} {...({ "x-file-name": "Home", "x-line-number": "299", "x-column": "54", "x-component": "p", "x-id": "Home_299_54", "x-dynamic": "false" } as any)}>YOUR TROPHY SHELF</p>
            <h2 {...({ "x-file-name": "Home", "x-line-number": "299", "x-column": "104", "x-component": "h2", "x-id": "Home_299_104", "x-dynamic": "false" } as any)}>Little wins, big brain</h2>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-trophy trophy-icon"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "299", "x-column": "141", "x-component": "Trophy", "x-id": "Home_299_141", "x-dynamic": "false" } as any)}>
            <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
            <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
            <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
            <path d="M4 22h16" />
            <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
            <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
          </svg>
        </div>
        <div className={"badge-row"} {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "18", "x-component": "div", "x-id": "Home_300_18", "x-dynamic": "false" } as any)}>
          <div className={"achievement-badge badge-gold"} {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "45", "x-component": "div", "x-id": "Home_300_45", "x-dynamic": "false" } as any)}>✦<small {...({ "x-column": "92", "x-component": "small", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_300_92", "x-line-number": "300" } as any)}>First<br {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "104", "x-component": "br", "x-id": "Home_300_104", "x-dynamic": "false" } as any)} />Steps</small></div>
          <div className={"achievement-badge badge-rose unlocked"} {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "129", "x-component": "div", "x-id": "Home_300_129", "x-dynamic": "false" } as any)}>🥞<small {...({ "x-column": "257", "x-component": "small", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_300_257", "x-line-number": "300" } as any)}>LIFO<br {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "268", "x-component": "br", "x-id": "Home_300_268", "x-dynamic": "false" } as any)} />Legend</small></div>
          <div className={"achievement-badge badge-sky locked"} {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "294", "x-component": "div", "x-id": "Home_300_294", "x-dynamic": "false" } as any)}>⌁<small {...({ "x-column": "347", "x-component": "small", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_300_347", "x-line-number": "300" } as any)}>Search<br {...({ "x-file-name": "Home", "x-line-number": "300", "x-column": "360", "x-component": "br", "x-id": "Home_300_360", "x-dynamic": "false" } as any)} />Scout</small></div>
        </div>
        <div className={"daily-card"} {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "18", "x-component": "div", "x-id": "Home_301_18", "x-dynamic": "false" } as any)}>
          <div className={"daily-title"} {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "46", "x-component": "div", "x-id": "Home_301_46", "x-dynamic": "false" } as any)}>
            <span {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "75", "x-component": "span", "x-id": "Home_301_75", "x-dynamic": "false" } as any)}>☀️</span>
            <strong {...({ "x-column": "90", "x-component": "strong", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_301_90", "x-line-number": "301" } as any)}>Daily side quest</strong>
            <b {...({ "x-column": "123", "x-component": "b", "x-dynamic": "false", "x-file-name": "Home", "x-id": "Home_301_123", "x-line-number": "301" } as any)}>+20 XP</b>
          </div>
          <p {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "142", "x-component": "p", "x-id": "Home_301_142", "x-dynamic": "false" } as any)}>Complete one mission before your chai break.</p>
          <div className={"daily-progress"} {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "193", "x-component": "div", "x-id": "Home_301_193", "x-dynamic": "false" } as any)}>
            <span style={{ width: "100%" }} {...({ "x-file-name": "Home", "x-line-number": "301", "x-column": "225", "x-component": "span", "x-id": "Home_301_225", "x-dynamic": "false" } as any)} />
          </div>
        </div>
        <button className={"reset-link"} data-testid="reset-demo-progress-btn" {...({ "x-file-name": "Home", "x-line-number": "302", "x-column": "18", "x-component": "button", "x-id": "Home_302_18", "x-dynamic": "false" } as any)}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-rotate-ccw"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "302", "x-column": "111", "x-component": "RotateCcw", "x-id": "Home_302_111", "x-dynamic": "false" } as any)}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg> reset demo progress</button>
      </aside>
    </section>
  );
}

function ImportedSectionTurnAnyTopicInto() {
  return (
    <section className={"ai-generator-card"} data-testid="ai-generator-card" {...({ "x-file-name": "Home", "x-line-number": "306", "x-column": "14", "x-component": "section", "x-id": "Home_306_14", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
      <div className={"ai-spark"} {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "16", "x-component": "div", "x-id": "Home_307_16", "x-dynamic": "false" } as any)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-wand-sparkles"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "42", "x-component": "WandSparkles", "x-id": "Home_307_42", "x-dynamic": "false" } as any)}>
          <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
          <path d="m14 7 3 3" />
          <path d="M5 6v4" />
          <path d="M19 14v4" />
          <path d="M10 2v2" />
          <path d="M7 8H3" />
          <path d="M21 16h-4" />
          <path d="M11 3H9" />
        </svg>
      </div>
      <div className={"ai-copy"} {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "74", "x-component": "div", "x-id": "Home_307_74", "x-dynamic": "false" } as any)}>
        <p className={"eyebrow purple-free"} {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "99", "x-component": "p", "x-id": "Home_307_99", "x-dynamic": "false" } as any)}>YOUR SYLLABUS, YOUR GAME</p>
        <h2 {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "162", "x-component": "h2", "x-id": "Home_307_162", "x-dynamic": "false" } as any)}>Turn any topic into a mission</h2>
        <p {...({ "x-file-name": "Home", "x-line-number": "307", "x-column": "200", "x-component": "p", "x-id": "Home_307_200", "x-dynamic": "false" } as any)}>Type a topic and Chitti will cook a Telugish story + boss quiz in seconds.</p>
      </div>
      <div className={"provider-switch"} data-testid="ai-provider-switch" {...({ "x-file-name": "Home", "x-line-number": "308", "x-column": "16", "x-component": "div", "x-id": "Home_308_16", "x-dynamic": "false" } as any)}>
        <span {...({ "x-file-name": "Home", "x-line-number": "308", "x-column": "82", "x-component": "span", "x-id": "Home_308_82", "x-dynamic": "false" } as any)}>Powered by</span>
        <button type="button" className={"selected"} data-testid="ai-provider-emergent-button" {...({ "x-file-name": "Home", "x-line-number": "308", "x-column": "105", "x-component": "button", "x-id": "Home_308_105", "x-dynamic": "false" } as any)}>Emergent AI</button>
        <button type="button" className={""} data-testid="ai-provider-openai-button" {...({ "x-file-name": "Home", "x-line-number": "308", "x-column": "287", "x-component": "button", "x-id": "Home_308_287", "x-dynamic": "false" } as any)}>ChatGPT</button>
      </div>
      <form className={"ai-form"} {...({ "x-file-name": "Home", "x-line-number": "309", "x-column": "16", "x-component": "form", "x-id": "Home_309_16", "x-dynamic": "false" } as any)}>
        <input data-testid="ai-syllabus-input" placeholder="e.g. OS Deadlocks, SQL Joins..." defaultValue="" {...({ "x-file-name": "Home", "x-line-number": "309", "x-column": "142", "x-component": "input", "x-id": "Home_309_142", "x-dynamic": "false" } as any)} />
        <button type="button" data-disabled="" tabIndex={0} disabled data-slot="button" data-testid="ai-generate-mission-btn" className={"group/button \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x72ounded-lg \x62order \x62order-transparent \x62g-clip-padding \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x74ransition-all \x6futline-none \x73elect-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary \x74ext-primary-foreground \x68over:\x62g-primary/\x380 \x68-8 \x67ap-1.\x35 \x70x-2.\x35 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 game-button game-button-orange"} {...({ "x-file-name": "Home", "x-line-number": "309", "x-column": "294", "x-component": "Button", "x-id": "Home_309_294", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>Generate mission<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-sparkles"} aria-hidden="true" {...({ "x-file-name": "Home", "x-line-number": "309", "x-column": "488", "x-component": "Sparkles", "x-id": "Home_309_488", "x-dynamic": "false" } as any)}><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></svg></button>
      </form>
    </section>
  );
}

function ImportedSectionAskChittiAnything() {
  return (
    <section className={"ask-chitti-card"} data-testid="ask-chitti-card" {...({ "x-file-name": "AskChitti", "x-line-number": "39", "x-column": "4", "x-component": "section", "x-id": "AskChitti_39_4", "x-dynamic": "false" } as any)}>
      <div className={"ask-chitti-heading"} {...({ "x-file-name": "AskChitti", "x-line-number": "40", "x-column": "6", "x-component": "div", "x-id": "AskChitti_40_6", "x-dynamic": "false" } as any)}>
        <div className={"ask-chitti-icon"} {...({ "x-file-name": "AskChitti", "x-line-number": "41", "x-column": "8", "x-component": "div", "x-id": "AskChitti_41_8", "x-dynamic": "false" } as any)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-bot"} aria-hidden="true" {...({ "x-file-name": "AskChitti", "x-line-number": "41", "x-column": "41", "x-component": "Bot", "x-id": "AskChitti_41_41", "x-dynamic": "false" } as any)}>
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
          </svg>
        </div>
        <div {...({ "x-file-name": "AskChitti", "x-line-number": "42", "x-column": "8", "x-component": "div", "x-id": "AskChitti_42_8", "x-dynamic": "false" } as any)}>
          <p className={"eyebrow sky"} {...({ "x-file-name": "AskChitti", "x-line-number": "42", "x-column": "13", "x-component": "p", "x-id": "AskChitti_42_13", "x-dynamic": "false" } as any)}>YOUR AI STUDY BUDDY</p>
          <h2 {...({ "x-file-name": "AskChitti", "x-line-number": "42", "x-column": "63", "x-component": "h2", "x-id": "AskChitti_42_63", "x-dynamic": "false" } as any)}>Ask Chitti anything</h2>
          <p {...({ "x-file-name": "AskChitti", "x-line-number": "42", "x-column": "91", "x-component": "p", "x-id": "AskChitti_42_91", "x-dynamic": "false" } as any)}>Stuck on a concept? Get a tiny explanation, analogy or hint — no judgement.</p>
        </div>
        <span className={"provider-live-pill emergent"} data-testid="active-ai-provider-label" {...({ "x-file-name": "AskChitti", "x-line-number": "43", "x-column": "8", "x-component": "span", "x-id": "AskChitti_43_8", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}><span {...({ "x-file-name": "AskChitti", "x-line-number": "43", "x-column": "98", "x-component": "span", "x-id": "AskChitti_43_98", "x-dynamic": "false" } as any)} /> Emergent AI · Claude</span>
      </div>
      <div className={"chat-history"} data-testid="chitti-chat-history" {...({ "x-file-name": "AskChitti", "x-line-number": "45", "x-column": "6", "x-component": "div", "x-id": "AskChitti_45_6", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
        <div className={"chat-bubble assistant"} data-testid="chitti-chat-message-0" style={{ transform: "translateY(0px)", opacity: "1" }} {...({ "x-file-name": "AskChitti", "x-line-number": "46", "x-column": "48", "x-component": "div", "x-id": "AskChitti_46_48", "x-dynamic": "false" } as any)}>
          <span {...({ "x-file-name": "AskChitti", "x-line-number": "46", "x-column": "167", "x-component": "span", "x-id": "AskChitti_46_167", "x-dynamic": "true", "x-source-type": "computed", "x-source-editable": "false" } as any)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-sparkles"} aria-hidden="true" {...({ "x-file-name": "AskChitti", "x-line-number": "46", "x-column": "202", "x-component": "Sparkles", "x-id": "AskChitti_46_202", "x-dynamic": "true", "x-source-type": "external", "x-source-editable": "false", "x-array-item-param": "turn" } as any)}>
              <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
              <path d="M20 2v4" />
              <path d="M22 4h-4" />
              <circle cx="4" cy="20" r="2" />
            </svg>
          </span>
          <p {...({ "x-file-name": "AskChitti", "x-line-number": "46", "x-column": "262", "x-component": "p", "x-id": "AskChitti_46_262", "x-dynamic": "true", "x-source-type": "static-imported", "x-source-path": "content", "x-source-editable": "false", "x-array-item-param": "turn" } as any)}>Namaste guru! Nenu Chitti 🤖 — any college concept ni simple Telugish lo break down chestha. Ask me anything!</p>
        </div>
      </div>
      <form className={"chat-compose"} {...({ "x-file-name": "AskChitti", "x-line-number": "49", "x-column": "6", "x-component": "form", "x-id": "AskChitti_49_6", "x-dynamic": "false" } as any)}>
        <input data-testid="chitti-chat-input" maxLength={2000} placeholder="e.g. Explain recursion like a biryani recipe..." defaultValue="" {...({ "x-file-name": "AskChitti", "x-line-number": "50", "x-column": "8", "x-component": "input", "x-id": "AskChitti_50_8", "x-dynamic": "false" } as any)} />
        <button type="submit" data-disabled="" tabIndex={0} disabled data-slot="button" data-testid="chitti-chat-send-button" aria-label="Send question" className={"group/button \x69nline-flex \x73hrink-0 \x69tems-center \x6austify-center \x72ounded-lg \x62order \x62order-transparent \x62g-clip-padding \x74ext-sm \x66ont-medium \x77hitespace-nowrap \x74ransition-all \x6futline-none \x73elect-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary \x74ext-primary-foreground \x68over:\x62g-primary/\x380 \x68-8 \x67ap-1.\x35 \x70x-2.\x35 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 game-button game-button-sky"} {...({ "x-file-name": "AskChitti", "x-line-number": "51", "x-column": "8", "x-component": "Button", "x-id": "AskChitti_51_8", "x-dynamic": "true" } as any)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide lucide-send"} aria-hidden="true" {...({ "x-file-name": "AskChitti", "x-line-number": "51", "x-column": "188", "x-component": "Send", "x-id": "AskChitti_51_188", "x-dynamic": "false" } as any)}>
            <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
            <path d="m21.854 2.147-10.94 10.939" />
          </svg>
        </button>
      </form>
    </section>
  );
}
