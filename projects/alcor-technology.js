/* Vision Lab presentation-only helpers.
   Existing navigation, optical simulation and companion logic remain in alcor.js. */
(() => {
    "use strict";
    const lab = document.getElementById("technology");
    if (!lab) return;

    const bindings = [
        ["ambient", "techAmbientValue", "%"],
        ["brightness", "techBrightnessValue", "%"],
        ["distance", "techDistanceValue", " ft"]
    ];
    const sync = () => {
        bindings.forEach(([inputId, outputId, unit]) => {
            const input = lab.querySelector("#" + inputId);
            const output = lab.querySelector("#" + outputId);
            if (input && output) output.value = input.value + unit;
        });
    };
    bindings.forEach(([id]) => {
        const input = lab.querySelector("#" + id);
        if (!input) return;
        input.addEventListener("input", sync);
        input.addEventListener("change", sync);
    });
    // These buttons programmatically change the existing distance range.
    ["advance", "wrongTurn"].forEach(id => {
        const button = lab.querySelector("#" + id);
        if (button) button.addEventListener("click", () => queueMicrotask(sync));
    });
    // Each scene has three visible depth targets within the same lens.
    // Coordinates are percentages of the unchanging lens/photo rectangle.
    const scenes = {
        "Indoor": {
            file: "optical-indoor.webp", brightness: 40,
            alt: "Sunlit living room with an open book, sofa and distant window",
            targets: {
                Near: ["Open book", 43, 75, 21, 10],
                Intermediate: ["Sofa", 63, 57, 25, 18],
                Distance: ["Window and garden", 73, 30, 9, 11]
            }
        },
        "Outdoor": {
            file: "optical-outdoor.webp", brightness: 80,
            alt: "Sunlit courtyard with flowers, stone seating and a distant hillside",
            targets: {
                Near: ["Flowers", 33, 59, 18, 18],
                Intermediate: ["Stone bench", 65, 55, 23, 13],
                Distance: ["Distant hillside", 68, 28, 19, 14]
            }
        },
        "Low light": {
            file: "optical-low-light.webp", brightness: 15,
            alt: "Evening cafe terrace with a folded menu, seating and illuminated distant buildings",
            targets: {
                Near: ["Folded menu", 31, 68, 12, 12],
                Intermediate: ["Cafe seating", 62, 54, 22, 17],
                Distance: ["Illuminated buildings", 69, 29, 18, 15]
            }
        },
        "Screen work": {
            file: "optical-screen-work.webp", brightness: 45,
            alt: "Daylit workspace with a printed document, computer monitor and far window",
            targets: {
                Near: ["Printed document", 44, 78, 16, 8],
                Intermediate: ["Computer monitor", 57, 38, 24, 17],
                Distance: ["Far window", 74, 30, 9, 10]
            }
        }
    };
    const assetPath = "alcor-technology-assets/";
    const ambient = lab.querySelector("#ambient");
    const environment = lab.querySelector("#environment");
    const vision = lab.querySelector("#vision");
    const lens = lab.querySelector("#adaptive");
    const readout = lab.querySelector("#adaptiveText");
    const focusReadout = lab.querySelector("#techFocusReadout");
    const sceneImages = [...lab.querySelectorAll(".tech-scene-image")];
    const focusMarkers = [...lab.querySelectorAll(".tech-focus-target")];

    const updateLens = () => {
        if (!ambient || !environment || !vision || !lens || !readout) return;
        const env = scenes[environment.value] ? environment.value : "Outdoor";
        const scene = scenes[env];
        const task = scene.targets[vision.value] ? vision.value : "Distance";
        const [label, x, y, width, height] = scene.targets[task];
        const light = Math.max(0, Math.min(100, Number(ambient.value) || 0));
        const shade = env === "Low light" ? 0 : Math.round(light * .75);

        // Both panels use the identical scene asset; frame overlay is fixed.
        const src = assetPath + scene.file;
        sceneImages.forEach((image, index) => {
            if (image.getAttribute("src") !== src) image.setAttribute("src", src);
            image.alt = index === 0 ? scene.alt : scene.alt + " with simulated adaptive tint";
        });

        // Illustrative tint, not a measured transmission or prescription.
        lens.style.setProperty("--tech-lens-opacity", String(shade / 100 * .68));
        lens.classList.add("tech-mask-active");
        readout.textContent = shade + "% simulated tint · " + env + " · " + task + " focus concept";

        // Same target on both panels, helping the user identify viewing depth.
        // No blur, optical-power changes or visual-acuity correction is claimed.
        focusMarkers.forEach(marker => {
            marker.style.setProperty("--tech-focus-x", x + "%");
            marker.style.setProperty("--tech-focus-y", y + "%");
            marker.style.setProperty("--tech-focus-w", width + "%");
            marker.style.setProperty("--tech-focus-h", height + "%");
            marker.classList.add("tech-focus-visible");
        });
        if (focusReadout) focusReadout.textContent = task + " viewing target · " + label;
    };

    // An environment initializes a sample brightness; manual adjustment is allowed.
    if (environment) environment.addEventListener("change", () => {
        const scene = scenes[environment.value];
        if (scene && ambient) {
            ambient.value = String(scene.brightness);
            // Preserve the original opticalPreview handler and the slider readout.
            ambient.dispatchEvent(new Event("input", { bubbles: true }));
        }
        updateLens();
    });
    [ambient, vision].forEach(control => {
        if (!control) return;
        control.addEventListener("input", updateLens);
        control.addEventListener("change", updateLens);
    });
    const calibrate = lab.querySelector("#calibrate");
    if (calibrate) calibrate.addEventListener("click", () => queueMicrotask(updateLens));

    // Warm the cache so both panels switch environments together.
    if (typeof Image === "function") {
        Object.values(scenes).forEach(scene => {
            const img = new Image();
            img.src = assetPath + scene.file;
        });
    }
    sync();
    updateLens();

    // Approved contextual display: the original core owns demonstration state;
    // UI radios synchronize its existing mode and scene selects.
    const contextPreview = lab.querySelector("#techContextPreview");
    if (contextPreview) {
        const get = id => lab.querySelector("#" + id);
        const fallback = get("hud"), photo = get("techContextImage"),
            overlay = get("techContextOverlay"), guide = get("techContextGuide"),
            card = get("techContextCard"), arrowHead = get("techContextArrowHead"), arrowOutline = get("techContextArrowOutline"),
            pathLine = get("techContextPathLine"), pathHalo = get("techContextPathHalo"),
            arrow = get("techContextArrow"), modeLabel = get("techContextMode"),
            primary = get("techContextPrimary"), secondary = get("techContextSecondary"),
            clock = get("techContextClock"), text = get("techContextReadout"),
            detail = get("techContextDetail"), hint = get("techContextControlHint"),
            mode = get("mode"), travel = get("travel"), scene = get("scene"),
            turn = get("turn"), distance = get("distance"), brightness = get("brightness"),
            advance = get("advance"), wrongTurn = get("wrongTurn"),
            routeStatus = get("routeStatus"), routeControls = get("navigationControls"),
            brightnessBlock = get("techContextBrightnessBlock"),
            lightingFallback = get("techContextLightingFallback"), modeFallback = get("techContextModeFallback"),
            lightingChoices = get("techContextLightingChoices"), displayChoices = get("techContextDisplayChoices"),
            drivingMessage = get("techContextDrivingMessage");
        const lightRadios = [...lab.querySelectorAll('input[name="techContextLighting"]')];
        const displayRadios = [...lab.querySelectorAll('input[name="techContextDisplay"]')];

        if ([fallback, photo, overlay, guide, card, arrowHead, arrowOutline, pathLine, pathHalo, arrow, modeLabel, primary, secondary, clock, text, detail, hint,
            mode, travel, scene, turn, distance, brightness, advance, wrongTurn, routeStatus, routeControls, brightnessBlock,
            lightingFallback, modeFallback, lightingChoices, displayChoices, drivingMessage].every(Boolean) &&
            lightRadios.length === 2 && displayRadios.length === 3) {
            const contexts = {
                Walking: ["city", "City walking", "Pedestrian courtyard with stone buildings and trees"],
                Outdoor: ["hiking", "Outdoor trail", "Natural woodland hiking trail with a dirt path and a fork among tall trees"],
                Running: ["running", "Running", "Dedicated compacted gravel running trail through a grassy park"],
                "Cycling research": ["cycling", "Cycling", "First-person bicycle view on a realistic paved rail trail with a crossing path"],
                "Driving research": ["driving", "Driving", "Windshield view of a wooded two-lane vehicle crossroads with marked left and right road branches in a stationary simulation"]
            };
            const modes = ["Navigation", "Focus", "Quiet"];
            // Manually aligned illustrative guidance for fixed sample photos.
            // The line stops on the visible approach; there is no live route.
            const paths = {
                Walking: {
                    Right: "M384 494 C384 438 378 397 378 361 Q378 340 411 332 L476 323",
                    Left: "M384 494 C384 438 378 397 378 361 Q378 340 345 332 L285 323",
                    Straight: "M384 494 C384 438 378 397 378 361 L378 326"
                },
                Outdoor: {
                    Right: "M384 494 C384 418 385 347 400 295 Q410 260 442 250 Q489 237 526 220 Q548 210 564 210 L584 210",
                    Left: "M384 494 C384 416 385 342 387 293 Q383 260 340 240 Q303 224 286 207 L278 197",
                    Straight: "M384 494 C384 418 385 347 395 297 Q400 274 407 266 L411 256"
                },
                Running: {
                    Right: "M390 494 C389 410 388 343 389 302 Q389 276 424 251 L520 226",
                    Left: "M390 494 C389 410 388 343 389 302 Q389 276 354 252 L268 238",
                    Straight: "M390 494 C389 410 388 343 389 302 L390 268"
                },
                "Cycling research": {
                    Right: "M466 451 C478 407 496 354 512 311 Q523 277 568 277 L706 279",
                    Left: "M466 451 C478 407 496 354 512 311 Q520 277 480 274 L320 271",
                    Straight: "M466 451 C478 407 496 354 512 311 Q530 269 539 245 L540 225"
                },
                "Driving research": {
                    Right: "M575 428 C548 396 509 357 477 325 Q450 302 472 299 Q500 294 552 288 Q590 285 618 283 L642 282",
                    Left: "M575 428 C548 396 507 358 477 325 Q451 302 415 292 Q367 285 330 285 L247 282",
                    Straight: "M575 428 C548 396 507 358 477 325 Q454 301 441 283 Q432 276 431 268 L432 264"
                }
            };
            let photoFailed = false;

            const reflectChoices = (radios, selected, disabled = false) => {
                radios.forEach(radio => {
                    radio.checked = radio.value === selected;
                    radio.disabled = disabled;
                    const label = radio.closest("label");
                    if (label) {
                        label.classList.toggle("is-selected", radio.checked);
                        label.classList.toggle("is-disabled", disabled);
                    }
                });
            };
            const setMode = value => {
                if (mode.value !== value) {
                    mode.value = value;
                    mode.dispatchEvent(new Event("change", { bubbles: true }));
                }
            };
            const isDriving = () => travel.value === "Driving research";
            const isOff = () => mode.value === "Quiet" || mode.value === "Driving";
            const showPhotoState = () => {
                const off = isOff();
                // Keep the original schematic as fallback only for active modes.
                // Never display a road-aligned route over a missing road image.
                contextPreview.hidden = photoFailed && !off && !isDriving();
                fallback.hidden = !contextPreview.hidden;
                photo.hidden = photoFailed;
                overlay.hidden = off || (isDriving() && photoFailed);
            };
            photo.addEventListener("load", () => { photoFailed = false; showPhotoState(); });
            photo.addEventListener("error", () => { photoFailed = true; showPhotoState(); });

            const updateContext = () => {
                const travelName = travel.value || "Walking";
                const night = scene.value === "Nighttime";
                const timeOfDay = night ? "Nighttime" : "Daylight";
                const driving = isDriving();
                const currentMode = isOff() ? "Quiet" : modes.includes(mode.value) ? mode.value : "Focus";
                const quiet = currentMode === "Quiet";
                const navigation = currentMode === "Navigation";
                const focus = currentMode === "Focus";
                const [sceneFile, activity, description] = contexts[driving ? "Driving research" : travelName] || contexts.Walking;
                const src = assetPath + "context-" + sceneFile + "-" + (night ? "night" : "day") + ".webp";
                const sampleTime = night ? "8:42 PM" : "10:42 AM";
                if (photo.getAttribute("src") !== src) {
                    photoFailed = false;
                    photo.setAttribute("src", src);
                }
                photo.alt = timeOfDay + " · " + description;
                clock.textContent = sampleTime;

                reflectChoices(lightRadios, timeOfDay);
                reflectChoices(displayRadios, currentMode);
                drivingMessage.hidden = !driving;
                overlay.hidden = quiet;
                // SVGElement lacks HTMLElement's reflecting .hidden property.
                // Toggle the real attribute so the CSS [hidden] rule is removed.
                if (navigation) guide.removeAttribute("hidden");
                else guide.setAttribute("hidden", "");
                arrow.hidden = !navigation;
                clock.hidden = !(navigation || focus);
                card.hidden = !navigation;
                overlay.setAttribute("data-display", currentMode);
                const level = Math.max(20, Math.min(100, Number(brightness.value) || 20));
                overlay.style.setProperty("--tech-display-intensity", String(.35 + (level - 20) / 80 * .65));

                // Irrelevant controls disappear, rather than cluttering the experience.
                routeControls.hidden = !navigation;
                brightnessBlock.hidden = quiet;
                [turn, distance, advance, wrongTurn].forEach(control => { control.disabled = !navigation; });
                brightness.disabled = quiet;
                if (!navigation) routeStatus.textContent = "";

                if (quiet) {
                    text.textContent = "Display paused.";
                    detail.textContent = activity + " · " + timeOfDay + " · No visual overlays";
                } else if (navigation) {
                    const dist = Number(distance.value);
                    const direction = ["Right", "Left", "Straight"].includes(turn.value) ? turn.value : "Straight";
                    const maneuver = direction === "Straight" ? "Continue straight" : "Turn " + direction.toLowerCase();
                    const symbol = { Right: "↱", Left: "↰", Straight: "↑" }[direction];
                    const route = (paths[travelName] || paths.Walking)[direction];
                    pathLine.setAttribute("d", route);
                    pathHalo.setAttribute("d", route);
                    // Draw the small porcelain arrowhead directly to match the approved preview.
                    // Its two wings follow the tangent of the final visible path segment.
                    const [fromX, fromY, x, y] = route.match(/-?\d+(?:\.\d+)?/g).map(Number).slice(-4);
                    const length = Math.hypot(x - fromX, y - fromY) || 1;
                    const ux = (x - fromX) / length, uy = (y - fromY) / length;
                    const backX = x - ux * 14, backY = y - uy * 14;
                    const p1 = [backX - uy * 8, backY + ux * 8];
                    const p2 = [backX + uy * 8, backY - ux * 8];
                    const head = "M" + p1.join(" ") + " L" + x + " " + y + " L" + p2.join(" ");
                    arrowHead.setAttribute("d", head);
                    arrowOutline.setAttribute("d", head);
                    const remaining = (0.6 + dist / 5280).toFixed(2);
                    const minutes = Math.ceil(Number(remaining) / (driving ? 25 : travelName === "Cycling research" ? 12 : 3) * 60);
                    const summary = maneuver + " · " + dist + " ft";
                    const journey = remaining + " mi remaining · " + minutes + " min";
                    modeLabel.textContent = "Navigation";
                    arrow.textContent = symbol;
                    arrow.setAttribute("data-direction", direction);
                    primary.textContent = summary;
                    secondary.textContent = journey;
                    text.textContent = summary;
                    detail.textContent = activity + " · " + timeOfDay + " · " + journey + (driving ? " (stationary simulation)" : " (sample)");
                    hint.textContent = driving ? "Illustrative driving route. Stationary preview only." : "Stationary route simulation.";
                } else {
                    text.textContent = "Focus display · time only";
                    detail.textContent = activity + " · " + timeOfDay + " · Route guidance hidden";
                }
                showPhotoState();
            };

            // Keep the core selects available as progressive fallback; hide them
            // only after the enhanced choices have been initialized.
            lightRadios.forEach(radio => radio.addEventListener("change", () => {
                if (!radio.checked) return;
                scene.value = radio.value;
                scene.dispatchEvent(new Event("change", { bubbles: true }));
                routeStatus.textContent = "";
            }));
            displayRadios.forEach(radio => radio.addEventListener("change", () => {
                if (!radio.checked) return;
                routeStatus.textContent = "";
                setMode(radio.value);
                updateContext();
            }));
            travel.addEventListener("change", () => {
                routeStatus.textContent = "";
                updateContext();
            });
            [mode, scene, turn, distance, brightness].forEach(control => {
                control.addEventListener("input", updateContext);
                control.addEventListener("change", updateContext);
            });
            [advance, wrongTurn].forEach(button => {
                button.addEventListener("click", () => queueMicrotask(updateContext));
            });

            // Prefetch the distinct activity scenes for quick lighting transitions.
            if (typeof Image === "function") {
                ["city", "hiking", "running", "cycling", "driving"].forEach(name => {
                    ["day", "night"].forEach(light => {
                        const img = new Image();
                        img.src = assetPath + "context-" + name + "-" + light + ".webp";
                    });
                });
            }
            // Keep the original select synchronized for the companion while
            // exposing only the three supported display preferences.
            const initialMode = modes.includes(mode.value) ? mode.value : "Navigation";
            if (mode.options) {
                Array.from(mode.options).forEach(option => {
                    if (!modes.includes(option.value)) option.remove();
                });
            }
            setMode(initialMode);
            updateContext();
            lightingFallback.hidden = true;
            modeFallback.hidden = true;
            lightingChoices.hidden = false;
            displayChoices.hidden = false;
        }
    }
})();
