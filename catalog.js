window.COURSEWORK = [
  {
    "assignment": 1,
    "id": 3006726,
    "title": "Locating Place | Space",
    "description": "An animated early-morning ocean translated from a partner’s written description. Clouds drift, water shimmers, and a paddleboard rises and falls with the current.",
    "controls": "Move the pointer horizontally to vary the breeze and water speed. Watch the clouds, ripples and gently drifting paddleboard. Use the console Pause control to stop the drawing.",
    "code": "millis() drives elapsed-time animation. sin() adds gentle bobbing and rocking; a loop draws moving water highlights. push()/pop() keep the rider and board moving together. Animated revision developed with Codex assistance.",
    "credits": "Based on a partner’s written description.",
    "photos": [],
    "slug": "assignment-01"
  },
  {
    "assignment": 2,
    "id": 3019079,
    "title": "Face Generator",
    "description": "A face generator that combines randomized proportions, expressions and pink or green palettes.",
    "controls": "Click for a new face. Move the pointer to guide its eyes; B changes the background; Space changes the mouth.",
    "code": "newFace() randomizes shared parameters. map() and constrain() make the eyes follow the pointer while staying inside the face.",
    "credits": "",
    "photos": [],
    "slug": "assignment-02"
  },
  {
    "assignment": 3,
    "id": 3024029,
    "title": "ocean over moon",
    "description": "An experimental clock measured through a repeating cycle of rising and falling ocean waves.",
    "controls": "Move the pointer to rotate the view. Hold the mouse to accelerate time; Space pauses the tide.",
    "code": "millis() measures elapsed time. Modulo creates a 20-second cycle; map() sets tide height and lerpColor() blends colors.",
    "credits": "",
    "photos": [],
    "slug": "assignment-03"
  },
  {
    "assignment": 4,
    "id": 3030688,
    "title": "Exquisite Corpse",
    "description": "A hybrid character assembled from three imagined bodies, animated through floating movement and a spinning record.",
    "controls": "Move the pointer to influence the character. Hold the mouse to spin the record faster.",
    "code": "Separate drawing functions assemble the head, torso and lower body. sin(frameCount) creates movement; push()/pop() isolate transformations.",
    "credits": "Pinky head by Marcel; QBQ upper body by Isabella; Jell lower body by Wendy.",
    "photos": [],
    "slug": "assignment-04"
  },
  {
    "assignment": 5,
    "id": 3034950,
    "title": "Bending wall illusion",
    "description": "A tiled wall whose straight lines appear to bend, with an interactive color mode and synthesized sound.",
    "controls": "Click inside the artwork to start audio and switch color modes. Move horizontally and vertically to affect movement and sound; M mutes.",
    "code": "Nested loops draw alternating tile rows. Pointer coordinates change parameters; native Web Audio oscillators generate tones.",
    "credits": "",
    "photos": [],
    "slug": "assignment-05"
  },
  {
    "assignment": 6,
    "id": 3042568,
    "title": "A Collection, Two Stories",
    "description": "A data portrait of 80 museum objects, viewed in collection order or chronological order. Color groups and interactive labels reveal different readings of the same archive.",
    "controls": "Press 1 for collection order or 2 for chronological order, or click the view buttons. Hover for metadata; click to keep a record selected; R clears it. No audio.",
    "code": "Parallel arrays connect 80 records. A loop draws a grid; sorting an index array changes the order without separating metadata. lerp() animates the transition and dist() detects hovering.",
    "credits": "Collection: Cleveland Museum of Art Open Access. Representative dates retained from the earlier dataset. Simplified revision developed with Codex assistance.",
    "photos": [],
    "slug": "assignment-06"
  },
  {
    "assignment": 7,
    "id": 3055625,
    "title": "The Memory That Remained",
    "description": "A narrative game about memory, love and rebirth, set in an imagined ghost market.",
    "controls": "Click to advance dialogue and choices. Use WASD to move during exploration. Follow the flute prompts and collect three memories.",
    "code": "A scene variable selects game states. Player, Ghost and MemoryItem classes handle movement, encounters and collection; native Web Audio plays the flute.",
    "credits": "A fictional narrative.",
    "photos": [],
    "slug": "assignment-07"
  }
];
