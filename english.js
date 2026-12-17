// Lesson data shares the pad events, presets and validation rules in lessons.js.
const englishLessons = [
  {
    title:'Meet the pads',
    intro:'Start in group A and listen for three sounds that make up a drum beat.',
    hint:'Each group has 12 pads. The sounds on your EP-133 depend on the project you have open.',
    steps:[
      ['Press A to select the drums','The four buttons on the left select groups A to D. Watch the light above A.'],
      ['Tap 1 for the kick','Listen for a deep thump. Tap again and notice how the sound fades.'],
      ['Tap 2 for the snare','Hear that sharp crack? The snare often lands on beats 2 and 4.'],
      ['Tap 3 for the closed hi-hat','Use that short tick between the kick and snare. Try 1, 3, 2, 3.']
    ],
    hardware:[
      'Turn the volume down and press MAIN. Hold MAIN and press a pad from 1 to 9 to select a project with sounds. Leave RECORD off for now.',
      'Select group A and tap 1, 2 and 3. Your sounds may differ from the simulator. Explore all 12 pads to find a deep kick, a sharp snare and a short closed hi-hat.',
      'If you hear nothing, check that the project has samples assigned. Press SOUND to see the sample number. The next lesson covers assigning sounds.'
    ]
  },
  {
    title:'Change a pad’s sound',
    intro:'Use SOUND mode to choose a different sample for one pad.',
    hint:'The practice library uses a few sample numbers. On the EP-133, kicks start at 001, snares at 100 and hi-hats at 200.',
    steps:[
      ['Press SOUND','The display switches from your position in the bar to a sample number.'],
      ['Tap 1 to select the kick','Look for 001. You’re editing only pad 1 in group A.'],
      ['Press + to switch to 002','Listen for a deeper, longer kick. Use − to go back.'],
      ['Press MAIN to return','Now − and + move between steps again.']
    ],
    hardware:[
      'Open a practice project you can edit. Press SOUND, select group A and tap 1.',
      'Use − and + to audition samples. Assign a kick to 1, a snare to 2 and a closed hi-hat to 3. Try looking near 001, 100 and 200.',
      'Press MAIN and try the pads again. Changes on the device affect the current project. Changes in the simulator stay in the browser.'
    ]
  },
  {
    title:'Set the tempo',
    intro:'Listen to the same drum loop at different speeds.',
    hint:'BPM means beats per minute. This loop has one bar of 4/4, with four steps per beat.',
    steps:[
      ['Press PLAY to hear the beat','Every four cells make one beat. The orange cell shows the current step.'],
      ['Press TEMPO to see the BPM','Higher numbers mean faster beats.'],
      ['Drag the orange X knob up','Raise the tempo from 96 to at least 110 BPM. You can also tap + repeatedly.'],
      ['Press PLAY again to stop','Listen for the last beat before you stop.']
    ],
    hardware:[
      'Press PLAY to loop an existing beat. If you haven’t recorded one yet, try the next lesson first.',
      'Press TEMPO and turn the orange X knob. Try moving from 96 to 110 BPM. The black Y knob sets the recording metronome volume.',
      'Press PLAY again to stop. You can also tap TEMPO repeatedly to set the tempo by ear.'
    ]
  },
  {
    title:'Record your first beat',
    intro:'Start with an empty loop. Listen for the four-beat count-in, then play.',
    hint:'Notes snap to the nearest sixteenth note. Load the lesson loop in Free play to edit individual steps.',
    steps:[
      ['Tap RECORD to arm recording','The recording light comes on. Wait before playing.'],
      ['Press PLAY and count to four','Listen for four clicks. Start when the display returns to 1.1.1.'],
      ['Tap 1 on beat 1 for the kick','Tap as the orange cursor returns to the far left. Missed it? Try the next time around.'],
      ['Tap 2 on beat 2 or 4','Aim for step 5 or 13 to add the snare. You can try again on the next pass.'],
      ['Press RECORD to finish','The loop keeps playing. Listen back, then press PLAY to stop.']
    ],
    hardware:[
      'Choose an empty pattern you can record into. Make sure group A has a kick and snare. Press MAIN, then tap RECORD followed by PLAY.',
      'After four clicks, count “one, two, three, four.” Play the kick on 1 and 3 and the snare on 2 and 4. The default one-bar pattern repeats, so you can add missing notes on the next pass.',
      'Press RECORD to stop recording while playback continues. Press PLAY to stop. Timing correction depends on your device settings.'
    ]
  },
  {
    title:'Build a beat step by step',
    intro:'Take your time. Place the kick on beat 1 and the snare on beat 2.',
    hint:'On the EP-133, hold RECORD while tapping a pad. Here, hold R or click RECORD and then the pad.',
    steps:[
      ['Press RECORD at 1.1.1','The digits show bar, beat and step. One click arms step recording.'],
      ['Tap 1 to add the kick','The first cell darkens to show a note.'],
      ['Press + four times to reach 1.2.1','Each press advances one sixteenth note. Beat 2 begins at step 5.'],
      ['Press RECORD again','Get ready to place a snare at this step.'],
      ['Tap 2 to add the snare','Use − to step back and check your notes.'],
      ['Press PLAY to listen','Listen to the space between the kick and snare.']
    ],
    hardware:[
      'Stop playback and press MAIN. Hold SHIFT and − until the display reads 1.1.1. Use the default sixteenth-note interval.',
      'Hold RECORD, tap the kick and release RECORD. Press + four times to reach 1.2.1. Hold RECORD and tap the snare.',
      'Add a kick at 1.3.1 and a snare at 1.4.1. Return to the beginning and press PLAY to hear all four beats.'
    ]
  },
  {
    title:'Play bass with KEYS',
    intro:'Turn one sound into 12 notes you can play across the pads.',
    hint:'Group B has a bass preset here. On your EP-133, assign a bass sound before pressing KEYS. The scale depends on your settings.',
    steps:[
      ['Select group B','The drum beat stays in group A. Each group can hold different instruments.'],
      ['Tap 1 to hear the bass','Listen closely. You’ll use this sound to play a melody.'],
      ['Press KEYS to change pitch','All 12 pads now play the same bass sound in semitone steps.'],
      ['Press PLAY to bring in the drums','Play along with the loop. Nothing gets recorded while RECORD is off.'],
      ['Tap 5 for a higher note','Now try 1, 5, 8. Press KEYS again to leave this mode.']
    ],
    hardware:[
      'Press SOUND, select group B and tap a pad. Use − and + to find a bass sound. Start around sample 400.',
      'With the pad selected, press KEYS. Each pad plays the same sound at a different pitch. You can change the scale in system settings.',
      'Press PLAY and follow the drums in group A. To record a bass line, stop playback, tap RECORD and then PLAY, and wait for the count-in.'
    ]
  },
  {
    title:'Mix drums and bass',
    intro:'Use the fader to adjust one group while the loop plays.',
    hint:'The fader defaults to LEVEL. Here, FADER restores volume control. In FX mode, it adjusts the delay send.',
    steps:[
      ['Press PLAY to hear both groups','Listen for the bass line and the drum pattern.'],
      ['Select group B','The fader on the left now affects only the bass.'],
      ['Pull the fader all the way down','Listen to group A on its own as the bass drops out.'],
      ['Raise the fader past halfway','Listen to how the mix changes when the bass comes back.'],
      ['Press PLAY to stop','Try making a loop of your own in Free play.']
    ],
    hardware:[
      'Find a loop with at least two groups playing. Press MAIN, then PLAY, and select group B.',
      'Hold FADER and tap pad 7, marked LEVEL, to assign the fader to group volume. Release the buttons and slowly lower the fader.',
      'Listen for the steady drum level in group A. Bring group B back up to taste. The white VOLUME knob at the top left controls the whole device.'
    ]
  }
].map((copy,i)=>({
  ...zhLessons[i],...copy,
  steps:zhLessons[i].steps.map(([event,,,test],j)=>[event,...copy.steps[j],test])
}))
