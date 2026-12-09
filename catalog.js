window.COURSEWORK = [
  {
    "assignment": 1,
    "id": 3006726,
    "title": "Locating Place | Space",
    "description": "An early-morning ocean scene translated from a partner’s written description into shapes and color.",
    "controls": "Look at the layered sky, water and reflections. This is a still image.",
    "code": "setup() creates an 800 × 600 canvas. noLoop() draws it once; rectangles, ellipses and transformations build the landscape.",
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
    "title": "MUseum",
    "description": "A walkable, dreaming museum that rearranges artworks by place, age and kind.",
    "controls": "Use Left/Right or move near the edges to walk. Click artwork to inspect; Escape closes it. 1/2/3 change halls, T changes theme, F toggles fullscreen. Use its SOUND control for audio. Internet is needed for collection images.",
    "code": "Parallel arrays hold collection metadata. arrange() maps objects to positions; lazy image loading and interpolated positions support navigation.",
    "credits": "Collection images: Cleveland Museum of Art Open Access (CC0). Original sketch cites Staircase Waterway by はぅ君 and 靈 by Zaron Chen as inspirations.",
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
