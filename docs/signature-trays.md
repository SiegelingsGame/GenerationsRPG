# Signature Tray contexts

The FAB is a single contextual navigation surface on phone and desktop. All in-game `UI.modal` pages join its tray; city, church and camp controls use the same anchor. Character sheets, shops, inventory and nested pages keep their existing handlers and Back history.

`UI.signatureContext()` resolves House, the top modal, battle, an open scene, then an active cave. Its contract supplies the title, seal icon, left and right labels, callbacks and disabled state. Scene seals toggle their own tray. Outside an activity the seal opens House. House remains accessible in each scene's action list.

Modal callers can provide `tray: { kind, title, primary }`, where `primary` is the actual action button. Events and cave rooms use this explicitly. Generic pages expose their visible primary purchase/action button when available; otherwise their wings provide Back/Close. Locked decisions keep their action requirements. Collapsing a decision hides its page without removing the modal or enabling map input.

`Crawl.active` keeps journey resumption paused until the party leaves, completes the cave, or loses/flees its fight. Hiding and reopening a cave room never rerolls it or changes its loot. Nested House and character pages preserve the room underneath.

Reference review: SiegelingTCG `src/main/resources/static/js/adventure.js` (`syncMapDockWings`, `syncBattleMenuWings`, `syncSiegeFabFace`), `js/shield-navigation.js`, and `css/siege-fab.css`; AnimeVsPlus2 `js/game.js` hub/return navigation and `css/style.css`, plus the NoAnime-rewrite branch. Generations retains its own artwork, gothic charcoal and oxblood palette, game actions and desktop support.

Validation: `tests/context-trays.test.cjs`, `tests/scene-trays.test.cjs`, and `tests/fab-ui.test.cjs`. Set `GAME_TEST_URL` to the running game server.

The dock frame is a measured SVG, redrawn through a shared ResizeObserver. Both flank outlines and the seal cutout derive from the current dock width and seal radius; no raster frame or disconnected border strips are used. Panels align with the flanks' straight horizontal top rims using the shared dock shoulder inset, and meet the seal's circular notch. Scene selections explicitly reveal collapsed trays, and detail pages opened directly from House preserve a return route. `tests/dock-polish.test.cjs` exercises repeated scene selection, detail navigation, resizing, touch bounds and hit testing.

Combat actions also end at the dock's upper notch; the sheet has no background or filler padding below the dock. The battle tray overlays the full-bleed arena instead of shrinking or shoving it under the top banner; inset measurement still records the tray's screen footprint for the dock contract. Trays reveal upward in place with a clipped animation, never a translation from off screen; reduced-motion preferences disable it. `tests/tray-origin.test.cjs` checks the anchors, inset measurement and animation contract; `tests/battle-tray-overlay.test.cjs` checks that the arena stays centered in the open stage.

Camps and cities enter with their scene tray collapsed, leaving the scene visible. The seal or left flank opens the menu; selecting a person or building still reveals the relevant tray immediately. Returning from a detail page preserves the current scene menu state.

Opening the camp tray tilts the camp view toward the party. Its framing follows the tray's actual top edge, with gentle vertical foreshortening on short screens to keep heads and feet visible. The baked lighting and shadows move with the scene, while companion labels and click targets use the same screen projection. Closing the tray restores the wider view, and reduced-motion settings snap directly to the new framing. `tests/camp-camera.test.cjs` validates party visibility, selection and restoration.

The founding summary is a dedicated launch tray. Its `tray.action` supplies the label and callback for Begin the line directly; there is no duplicate or hidden Start button in the dossier. `tray.back` returns to the start options. The family crest remains the central seal, attributes are expandable, and reroll/banner editing remain secondary actions. `tests/launch-tray.test.cjs` covers the single launch control, rename validation, banner editing, reroll, Back and saving.
