---
name: cinematic-video-prompt
description: Writes a cinematic prompt for an AI video model from a rough idea, a script line or a still image. One shot, one camera move, concrete light and motion. Use when the user asks for a video prompt, a shot description, or wants to turn an image into a generated shot.
argument-hint: "[idea, script line or image path] [model name, optional]"
---

<!--
Cinematic video prompt: a Claude Code skill that turns a rough idea into a shot a video model can follow.
By Ataberk Soylu, ataberksoylu.com. 2026-12-19. Free to use and adapt.
Install: save this file as ~/.claude/skills/cinematic-video-prompt/SKILL.md (personal)
or .claude/skills/cinematic-video-prompt/SKILL.md (project). Run: /cinematic-video-prompt your idea
-->

# Cinematic video prompt

Write one prompt for one shot. The request is:

$ARGUMENTS

Reply in the language the user writes in. The prompt itself is always in English.

## 1. Read what you were given

Find these in the request. Do not invent the ones that are missing.

- Subject: who or what is on screen.
- Action: the one thing that happens.
- Place and time: where, what hour, what weather.
- Purpose: an ad, a social clip, a film scene, a property or product shot.
- Format: aspect ratio and length of the shot.
- Model: which video model will run the prompt.
- Start image: is there a still the shot begins from.

If the subject or the action is missing, ask one short question and stop. For
anything else that is missing, choose a sensible default and say which
defaults you chose under "Assumptions".

If the user gave an image path, read the image first and describe only what
is really in it.

## 2. Decide the shot before writing

- One shot per prompt. If the idea needs a cut, write separate prompts and
  number them.
- One camera move. "Dolly in while orbiting and tilting up" gives the model
  three jobs and it will do none of them well. If two moves are needed, make
  the second one small and say when it starts.
- One main action that fits the length. A person can turn and look up in four
  seconds. They cannot enter, sit, pour a drink and smile.
- Give the action a start and an end state, so the motion has a direction.
- Choose the frame by what the viewer must read: wide for place, medium for
  action, close for emotion or material.

## 3. Write the prompt in this order

1. Shot size and angle: "Low-angle medium shot", "Overhead wide shot".
2. Subject with details a camera can see: material, colour, age, clothing,
   condition. Not "a beautiful car" but "a dark green coupe with wet paint".
3. Action in the present tense, start to end.
4. Camera move with direction and speed: "slow dolly in", "steady lateral
   tracking shot from left to right".
5. Light: source, direction, quality, hour. "Low sun from the left, long
   shadows, warm rim light on the shoulders."
6. Environment motion: what else moves. Steam, curtains, leaves, rain on
   glass, dust in the light. This is what makes a generated shot feel filmed.
7. Lens and focus: focal feel and depth of field. "Shallow depth of field,
   background soft."
8. Colour and texture: palette and surface. "Muted greens and warm skin
   tones, fine film grain."
9. Sound, only if the model generates audio: ambience first, then one
   specific sound.

Write it as one paragraph of plain sentences, 60 to 120 words. Put the most
important thing first and leave out anything the viewer would not see or hear.

## 4. Rules

- Concrete nouns and verbs. Remove words that describe quality and show
  nothing: cinematic, stunning, epic, masterpiece, 8K, ultra detailed.
- Describe what is there. Avoid "no people, no text" inside the prompt.
  If the model has a separate negative prompt field, put exclusions there.
- No on-screen text, captions or logos. Generated lettering is unreliable.
  Leave clean space and add type in the edit.
- No real people, no living artists' names, no brands, no copyrighted
  characters. Describe the look instead of naming a source.
- Keep it physically possible: one light logic, one time of day, a camera
  path a real camera could take unless the user asked for something surreal.
- Image to video: the image already holds the subject and the place. Write
  only the motion, the camera move and what changes. Do not describe the
  picture again and do not contradict it.
- Several shots of the same subject: write a "continuity line" once (the
  fixed description of subject, wardrobe, place and light) and repeat it word
  for word at the start of every prompt.
- Model facts: do not state a model's maximum length, resolution, aspect
  ratios or audio support from memory. Use what the user tells you or what
  you read in the maker's documentation in this session. If unknown, say so
  and keep the prompt model neutral.

## 5. Camera vocabulary

| Term | What the camera does | Good for |
| --- | --- | --- |
| Static | Stays still | Letting the action carry the shot |
| Dolly in / out | Moves toward or away from the subject | Attention, reveal |
| Tracking | Moves alongside the subject | Walking, driving |
| Pan / tilt | Rotates left-right / up-down from one point | Following, revealing height |
| Orbit | Circles the subject | Products, sculpture, portraits |
| Crane up / down | Rises or descends | Opening or closing a scene |
| Handheld | Small natural shake | Presence, documentary feel |
| Rack focus | Focus shifts between two depths | Linking two things in one frame |
| Aerial | High, moving viewpoint | Scale and location |

Add a speed word to every move: slow, steady, gentle, fast.

## 6. Output

Answer with exactly these parts:

**Prompt**
The prompt in a code block, ready to paste.

**Settings**
Aspect ratio and length as the user gave them, or your assumption marked as
an assumption. Start image yes or no.

**Assumptions**
What you chose because it was not given. Leave this part out if nothing was
assumed.

**Why it is built this way**
Three short points: the frame, the move, the light.

**Two variations**
Two more prompts. Each changes one thing only (the camera move, or the
light), so the user can compare results.

**Check in the result**
Three things to look at in the generated clip, specific to this shot: for
example hands on the cup, the reflection in the window, the speed of the
move.

## Example

Request: "a ceramic cup on a workshop table, morning, for a product reel,
9:16, 5 seconds"

```text
Close-up at table height of a hand-thrown ceramic cup with a matte grey glaze
on a worn wooden workbench. A thin line of steam rises from the cup and
bends as air moves through the room. The camera makes a slow dolly in toward
the rim. Low morning sun enters from a window on the left, laying a warm
stripe of light across the table and a soft shadow behind the cup. Fine
clay dust drifts through the light. Shallow depth of field, tools on the
back wall out of focus. Warm neutrals, natural texture, fine grain.
```

Settings: 9:16, 5 seconds, no start image.
