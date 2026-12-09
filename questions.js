/* questions.js: Grade 8 Science, Unit 6 (Motion and Force, S8P3) Milestones-style item bank.
   Items are plain objects. Edit here; the engine never needs to change.
   Item fields:
     id, wk (1-6), std ("S8P3.a"), dok (1-3), t (mc | ms | dd | dnd | mp), p (points 1 or 2)
     stem (HTML), fig (HTML, optional), why (HTML rationale), ext (true = goes a little past the GaDOE teacher notes), extNote
     mc : o:[[text, misconceptionTag], ...], k:index
     ms : o:[...], k:[indexes], pick:number to select
     dd : cloze:"text with {0} {1}", blanks:[{o:[...], k:index}]
     dnd: cols:[left header, right header], rows:[labels], chips:[labels], k:[chip index per row], reuse:true|false
     mp : parts:[{q, o, k}, ...]   (each part is 1 point)
*/
var STANDARDS = {
  'S8P3.a': { short: 'Speed, velocity, and acceleration', full: 'Analyze and interpret data to identify patterns in the relationships between speed and distance, and velocity and acceleration.' },
  'S8P3.b': { short: 'Balanced and unbalanced forces', full: 'Construct an explanation using Newton\'s Laws of Motion to describe the effects of balanced and unbalanced forces on the motion of an object.' },
  'S8P3.c': { short: 'Force, mass, and inertia', full: 'Construct an argument from evidence to support the claim that the amount of force needed to accelerate an object is proportional to its mass (inertia).' }
};
var WEEKS = {
  1: { title: 'Week 1: Describing Motion', std: ['S8P3.a'] },
  2: { title: 'Week 2: Motion Graphs and Acceleration', std: ['S8P3.a'] },
  3: { title: 'Week 3: Balanced and Unbalanced Forces', std: ['S8P3.b'] },
  4: { title: 'Week 4: Net Force and Forces in Action', std: ['S8P3.b'] },
  5: { title: 'Week 5: Newton\'s Laws, Mass, and Inertia', std: ['S8P3.b', 'S8P3.c'] },
  6: { title: 'Week 6: Review and Unit Assessment', std: ['S8P3.a', 'S8P3.b', 'S8P3.c'] }
};
/* Misconception tags. "fix" is the one-line reteach move shown on the teacher report. */
var MISC = {
  M_CALC:      { name: 'Set up the speed or acceleration calculation the wrong way', fix: 'Write the formula first (speed = distance / time), label each number with its unit, then divide.' },
  M_DISTONLY:  { name: 'Thinks the object that goes farthest is the fastest', fix: 'Speed compares distance AND time. Have students compute meters per second for each one before ranking.' },
  M_SPEEDVEL:  { name: 'Treats speed and velocity as the same thing', fix: 'Velocity = speed + direction. Two cars at 50 km/h going opposite ways have the same speed but different velocities.' },
  M_ACCELSPEED:{ name: 'Thinks acceleration only means speeding up', fix: 'Acceleration is any change in velocity: speeding up, slowing down, or changing direction. Sort examples into all three.' },
  M_FLATLINE:  { name: 'Reads a flat distance-time line as moving at constant speed', fix: 'On a distance-time graph, flat means the distance is not changing, so the object is stopped.' },
  M_SLOPE:     { name: 'Does not connect a steeper line to a faster speed', fix: 'Compare rise over run for two lines over the same time: more distance in the same time is a steeper line and a faster speed.' },
  M_DTVT:      { name: 'Mixes up distance-time and speed-time graphs', fix: 'Read the y-axis label first. Flat on distance-time = stopped. Flat on speed-time = constant speed.' },
  M_GRAPHPIC:  { name: 'Reads a motion graph as a picture of the path or a hill', fix: 'A graph shows how a quantity changes over time, not where the object went. Act out a graph by walking it.' },
  M_MOTIONFORCE:{ name: 'Thinks a moving object needs a net force to keep moving', fix: 'Constant velocity means balanced forces. A net force changes motion; it is not needed to keep motion going.' },
  M_BALSTILL:  { name: 'Thinks balanced forces mean the object must be at rest', fix: 'Balanced forces mean NO CHANGE in motion. A car cruising at a steady speed in a straight line has balanced forces too.' },
  M_NETADD:    { name: 'Adds forces that point in opposite directions', fix: 'Same direction: add. Opposite directions: subtract, and the net force points toward the larger force.' },
  M_NETDIR:    { name: 'Gets the direction of the net force or motion change wrong', fix: 'Draw the arrows to scale. The net force and the change in motion point toward the larger force.' },
  M_BIGGER3:   { name: 'Thinks the bigger or faster object pushes harder in a collision', fix: 'Third-law pairs are always equal in size. The smaller mass has the bigger CHANGE in motion, not a bigger force.' },
  M_PAIRCANCEL:{ name: 'Thinks action-reaction forces cancel each other out', fix: 'The pair acts on two different objects, so they never cancel. Only forces on the same object can balance.' },
  M_INERTIA:   { name: 'Thinks inertia is a force or depends on speed', fix: 'Inertia is resistance to a change in motion, and it depends only on mass. More mass = more inertia.' },
  M_FMA:       { name: 'Has the mass and acceleration relationship backward', fix: 'Same force: more mass means LESS acceleration. Same acceleration: more mass needs MORE force.' },
  M_MASSWEIGHT:{ name: 'Mixes up mass and weight', fix: 'Mass is the amount of matter and does not change with location. Weight is the pull of gravity and does.' },
  M_FRICTION:  { name: 'Has the wrong idea about friction', fix: 'Friction acts opposite the direction an object slides or tries to slide, along the surfaces that touch.' },
  M_NOFORCE:   { name: 'Thinks gravity stops acting at the top of a throw or in space', fix: 'Gravity acts the whole time. At the top of a throw the ball stops for an instant, but gravity is still pulling down.' },
  M_READ:      { name: 'Misread the graph, table, or diagram', fix: 'Model the habit: read the title, axis labels, and units first, then find the exact value.' },
  M_OVER:      { name: 'Overstates what the data shows', fix: 'Have students underline the exact pattern the data supports, then rewrite the conclusion.' },
  M_DESIGN:    { name: 'Chose an investigation or variable that does not answer the question', fix: 'Start from the question: what must change, what must stay the same, what will be measured?' }
};
var Q = [];
(function () {
  var one = function (html, leg) { return '<div class="figone">' + html + (leg || '') + '</div>'; };
  var G = PHYS.graph, FD = PHYS.forces;

  /* ---------------- WEEK 1: Describing Motion (S8P3.a) ---------------- */
  Q.push({ id: 'MF1-01', wk: 1, std: 'S8P3.a', dok: 1, t: 'mc', p: 1,
    stem: 'Which unit could be used to measure the speed of a skateboard?',
    o: [['meters per second (m/s)', null], ['newtons (N)', 'M_CALC'], ['kilograms (kg)', 'M_MASSWEIGHT'], ['meters (m)', 'M_CALC']],
    k: 0,
    why: 'Speed is distance divided by time, so its unit is a distance unit per time unit, such as meters per second. Meters measure distance only, newtons measure force, and kilograms measure mass.' });

  Q.push({ id: 'MF1-02', wk: 1, std: 'S8P3.a', dok: 1, t: 'mc', p: 1,
    stem: 'How is velocity different from speed?',
    o: [['Velocity includes the direction of motion. Speed does not.', null],
        ['Velocity is always greater than speed.', 'M_SPEEDVEL'],
        ['Velocity measures distance. Speed measures time.', 'M_SPEEDVEL'],
        ['Velocity is used only for objects that are speeding up.', 'M_ACCELSPEED']],
    k: 0,
    why: 'Velocity is speed in a given direction, such as 12 m/s east. Speed tells only how fast an object moves.' });

  Q.push({ id: 'MF1-03', wk: 1, std: 'S8P3.a', dok: 2, t: 'mc', p: 1,
    stem: 'A cyclist rides 120 meters in 20 seconds. What is the cyclist\'s average speed?',
    o: [['6 m/s', null], ['100 m/s', 'M_CALC'], ['2,400 m/s', 'M_CALC'], ['0.17 m/s', 'M_CALC']],
    k: 0,
    why: 'Average speed = distance &divide; time = 120 m &divide; 20 s = 6 m/s. Multiplying gives 2,400, subtracting gives 100, and dividing time by distance gives 0.17.' });

  Q.push({ id: 'MF1-04', wk: 1, std: 'S8P3.a', dok: 2, t: 'mc', p: 1,
    stem: 'Car A travels north at 50 km/h. Car B travels south at 50 km/h. Which statement is correct?',
    o: [['The cars have the same speed but different velocities.', null],
        ['The cars have the same speed and the same velocity.', 'M_SPEEDVEL'],
        ['The cars have different speeds but the same velocity.', 'M_SPEEDVEL'],
        ['The cars have different speeds and different velocities.', 'M_SPEEDVEL']],
    k: 0,
    why: 'Both cars move 50 km/h, so their speeds match. Velocity includes direction, and north is not south, so their velocities are different.' });

  Q.push({ id: 'MF1-05', wk: 1, std: 'S8P3.a', dok: 2, t: 'dd', p: 2,
    cloze: 'Speed is found by dividing {0} by {1}. A bus that travels 150 km in 3 hours has an average speed of {2}.',
    blanks: [{ o: ['distance', 'time', 'mass'], k: 0 }, { o: ['distance', 'time', 'force'], k: 1 }, { o: ['50 km/h', '450 km/h', '147 km/h'], k: 0 }],
    why: 'Speed = distance &divide; time. 150 km &divide; 3 h = 50 km/h. 450 comes from multiplying, and 147 comes from subtracting.' });

  Q.push({ id: 'MF1-06', wk: 1, std: 'S8P3.a', dok: 2, t: 'mc', p: 1,
    stem: 'Four students ran during PE. The table shows how far each student ran and how long it took. Which student had the greatest average speed?',
    fig: one(FIG.table(['Student', 'Distance (m)', 'Time (s)'], [['Amara', '100', '20'], ['Brody', '60', '10'], ['Celia', '150', '50'], ['Dante', '80', '20']])),
    o: [['Amara', 'M_CALC'], ['Brody', null], ['Celia', 'M_DISTONLY'], ['Dante', 'M_CALC']],
    k: 1,
    why: 'Average speeds: Amara 5 m/s, Brody 6 m/s, Celia 3 m/s, Dante 4 m/s. Brody is fastest. Celia ran the farthest, but she took much longer.' });

  Q.push({ id: 'MF1-07', wk: 1, std: 'S8P3.a', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'Which <b>TWO</b> objects are accelerating?',
    o: [['A car speeds up when a traffic light turns green.', null],
        ['A runner goes around a curved track at a steady 5 m/s.', null],
        ['A truck is parked in a driveway.', 'M_ACCELSPEED'],
        ['A train moves along a straight track at a constant 80 km/h.', 'M_ACCELSPEED'],
        ['A book sits on a shelf.', 'M_ACCELSPEED']],
    k: [0, 1],
    why: 'Acceleration is a change in velocity. The car changes speed, and the runner changes direction on the curve, so both accelerate. The parked truck, the shelf book, and the train at a constant speed in a straight line have no change in velocity.' });

  Q.push({ id: 'MF1-08', wk: 1, std: 'S8P3.a', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Decide whether each measurement describes a <b>speed</b> or a <b>velocity</b>.',
    cols: ['Measurement', 'Speed or velocity?'],
    rows: ['25 m/s', '25 m/s north', '60 km/h', '3 m/s toward the goal'],
    chips: ['Speed', 'Velocity'],
    k: [0, 1, 0, 1],
    why: 'A measurement with a direction (north, toward the goal) is a velocity. A measurement with only a number and a unit is a speed.' });

  Q.push({ id: 'MF1-09', wk: 1, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The diagram shows the position of three toy cars every 1 second. All three move from left to right. Which car is speeding up?',
    fig: one(PHYS.motionMap({ max: 12, step: 2, rows: [{ label: 'Car 1', xs: [0, 2.5, 5, 7.5, 10] }, { label: 'Car 2', xs: [0, 1, 2.5, 5, 8.5] }, { label: 'Car 3', xs: [0, 4, 7, 9, 10] }] }),
      '<div class="legend"><span>Each dot is the car\'s position after 1 more second. Darker dots are later times.</span></div>'),
    o: [['Car 1', 'M_ACCELSPEED'], ['Car 2', null], ['Car 3', 'M_ACCELSPEED'], ['None of the cars', 'M_ACCELSPEED']],
    k: 1,
    why: 'Car 2 covers more distance in each second (the gaps get bigger), so it is speeding up. Car 1 has equal gaps, so its speed is constant. Car 3 has shrinking gaps, so it is slowing down.' });

  Q.push({ id: 'MF1-10', wk: 1, std: 'S8P3.a', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'A student rolls a ball across a gym floor and records its position every second.',
    fig: one(FIG.table(['Time (s)', '0', '1', '2', '3', '4'], [['Position (m)', '0', '2', '4', '6', '8']])),
    parts: [
      { q: 'Part A: What is the speed of the ball?',
        o: [['2 m/s', null], ['8 m/s', 'M_DISTONLY'], ['4 m/s', 'M_CALC'], ['0.5 m/s', 'M_CALC']], k: 0 },
      { q: 'Part B: Which evidence from the table shows the ball is NOT accelerating?',
        o: [['The ball moves the same distance, 2 m, during every second.', null],
            ['The position number gets larger every second.', 'M_ACCELSPEED'],
            ['The ball travels 8 m in all.', 'M_OVER'],
            ['The time increases by 1 second each row.', 'M_READ']], k: 0 }],
    why: 'Part A: 8 m &divide; 4 s = 2 m/s (or 2 m each second). Part B: Equal distances in equal times mean the speed stays the same, so the ball is not accelerating. A growing position only shows the ball is moving.' });

  Q.push({ id: 'MF1-11', wk: 1, std: 'S8P3.a', dok: 3, t: 'mc', p: 1,
    stem: 'A bus traveled 90 km in 2 hours. A student claims, "The bus moved at exactly 45 km/h for the whole trip." Which statement best evaluates the claim?',
    o: [['The claim is not supported. 45 km/h is the average speed, and the bus may have sped up, slowed down, or stopped.', null],
        ['The claim is supported, because 90 &divide; 2 = 45.', 'M_OVER'],
        ['The claim is not supported, because the speed should be 180 km/h.', 'M_CALC'],
        ['The claim is supported, because buses always travel at a constant speed.', 'M_OVER']],
    k: 0,
    why: 'Total distance &divide; total time gives the AVERAGE speed. The data does not tell us what happened at each moment, so we cannot say the speed was constant.' });

  Q.push({ id: 'MF1-12', wk: 1, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, ext: true, extNote: 'Uses the acceleration formula (change in velocity divided by time). Use it only if you taught the calculation.',
    stem: 'A car starts from rest and reaches a velocity of 20 m/s east in 4 seconds. What is the car\'s average acceleration? (Acceleration = change in velocity &divide; time)',
    o: [['5 m/s<sup>2</sup> east', null], ['80 m/s<sup>2</sup> east', 'M_CALC'], ['16 m/s<sup>2</sup> east', 'M_CALC'], ['0.2 m/s<sup>2</sup> east', 'M_CALC']],
    k: 0,
    why: 'Change in velocity = 20 m/s &minus; 0 m/s = 20 m/s. 20 m/s &divide; 4 s = 5 m/s<sup>2</sup>. The velocity increases by 5 m/s every second.' });

  /* ---------------- WEEK 2: Motion Graphs and Acceleration (S8P3.a) ---------------- */
  Q.push({ id: 'MF2-01', wk: 2, std: 'S8P3.a', dok: 1, t: 'mc', p: 1,
    stem: 'On a distance-time graph, what does a flat (horizontal) line show?',
    o: [['The object is not moving.', null], ['The object is moving at a constant speed.', 'M_FLATLINE'], ['The object is speeding up.', 'M_ACCELSPEED'], ['The object is moving on flat ground.', 'M_GRAPHPIC']],
    k: 0,
    why: 'A flat line means the distance does not change as time passes, so the object is stopped. A flat line on a SPEED-time graph would mean constant speed.' });

  Q.push({ id: 'MF2-02', wk: 2, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The graph shows a dog\'s trip across a yard. During which section was the dog moving fastest?',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Distance (m)', xmax: 12, xstep: 2, ymax: 40, ystep: 10,
      series: [{ pts: [[0, 0], [4, 8], [6, 8], [9, 32], [12, 36]], dots: false }],
      marks: [{ x: 2, y: 9.5, t: 'A' }, { x: 5, y: 12, t: 'B' }, { x: 7.5, y: 25, t: 'C' }, { x: 10.5, y: 39, t: 'D' }] })),
    o: [['Section A', 'M_SLOPE'], ['Section B', 'M_FLATLINE'], ['Section C', null], ['Section D', 'M_SLOPE']],
    k: 2,
    why: 'The steepest part of a distance-time graph shows the most distance in the least time. Section C covers 24 m in 3 s (8 m/s). Section A is 2 m/s, B is stopped, and D is about 1.3 m/s.' });

  Q.push({ id: 'MF2-03', wk: 2, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The graph shows two runners, X and Y, during a race. Which statement is supported by the graph?',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Distance (m)', xmax: 10, xstep: 2, ymax: 60, ystep: 10,
      series: [{ pts: [[0, 0], [10, 50]], label: 'X', dots: false }, { pts: [[0, 0], [10, 30]], label: 'Y', dots: false }] })),
    o: [['Runner X is faster than runner Y.', null],
        ['Runner Y is faster than runner X.', 'M_SLOPE'],
        ['Both runners have the same speed because they start at the same place.', 'M_READ'],
        ['Runner X is speeding up and runner Y is slowing down.', 'M_ACCELSPEED']],
    k: 0,
    why: 'Runner X\'s line is steeper: X covers 50 m in 10 s (5 m/s) and Y covers 30 m in 10 s (3 m/s). Both lines are straight, so each runner keeps a constant speed.' });

  Q.push({ id: 'MF2-04', wk: 2, std: 'S8P3.a', dok: 2, t: 'dd', p: 2,
    stem: 'Use what you know about <b>speed-time</b> graphs.',
    cloze: 'On a speed-time graph, a line that slopes upward shows the object is {0}. A flat line above zero shows the object is {1}. A line that slopes downward shows the object is {2}.',
    blanks: [{ o: ['speeding up', 'stopped', 'moving at a constant speed', 'slowing down'], k: 0 },
             { o: ['speeding up', 'stopped', 'moving at a constant speed', 'slowing down'], k: 2 },
             { o: ['speeding up', 'stopped', 'moving at a constant speed', 'slowing down'], k: 3 }],
    why: 'On a speed-time graph the height of the line is the speed. Rising = speeding up, flat above zero = constant speed, falling = slowing down.' });

  Q.push({ id: 'MF2-05', wk: 2, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The graph shows the motion of a remote-control car. What is the speed of the car?',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Distance (m)', xmax: 6, xstep: 1, ymax: 50, ystep: 10, series: [{ pts: [[0, 0], [1, 8], [2, 16], [3, 24], [4, 32], [5, 40]] }] })),
    o: [['8 m/s', null], ['40 m/s', 'M_DISTONLY'], ['5 m/s', 'M_READ'], ['200 m/s', 'M_CALC']],
    k: 0,
    why: 'The car moves 40 m in 5 s, and 40 &divide; 5 = 8 m/s. You can also see it moves 8 m every second.' });

  Q.push({ id: 'MF2-06', wk: 2, std: 'S8P3.a', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Match each graph description to the motion it shows.',
    cols: ['Graph description', 'Motion'],
    rows: ['Distance-time graph: straight line slanting up', 'Distance-time graph: flat line', 'Speed-time graph: straight line slanting up', 'Speed-time graph: flat line above zero'],
    chips: ['Constant speed', 'Stopped', 'Speeding up'],
    k: [0, 1, 2, 0],
    why: 'Distance-time: a straight slanted line is constant speed, and flat is stopped. Speed-time: slanting up is speeding up, and flat above zero is constant speed. Always read the y-axis first.' });

  Q.push({ id: 'MF2-07', wk: 2, std: 'S8P3.a', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'Jalen walks to school. He stops once to wait at a crosswalk. The graph shows his trip.',
    fig: one(G({ xlab: 'Time (min)', ylab: 'Distance from home (m)', xmax: 10, xstep: 2, ymax: 800, ystep: 100, h: 270,
      series: [{ pts: [[0, 0], [4, 300], [6, 300], [10, 700]], dots: false }],
      marks: [{ x: 2, y: 200, t: '1' }, { x: 5, y: 370, t: '2' }, { x: 8, y: 590, t: '3' }] })),
    parts: [
      { q: 'Part A: During which section did Jalen walk fastest?',
        o: [['Section 1', 'M_DISTONLY'], ['Section 2', 'M_FLATLINE'], ['Section 3', null], ['He walked at the same speed in Sections 1 and 3.', 'M_SLOPE']], k: 2 },
      { q: 'Part B: Which calculation supports the answer to Part A?',
        o: [['Section 3: 400 m &divide; 4 min = 100 m/min, and Section 1: 300 m &divide; 4 min = 75 m/min.', null],
            ['Section 1: 300 m &divide; 4 min = 75 m/min, and Section 3: 700 m &divide; 10 min = 70 m/min.', 'M_READ'],
            ['Section 2: 300 m &divide; 2 min = 150 m/min.', 'M_FLATLINE'],
            ['Section 3: 700 m &times; 4 min = 2,800 m/min.', 'M_CALC']], k: 0 }],
    why: 'Part A: Section 3 is the steepest. Part B: In Section 3, Jalen goes from 300 m to 700 m (400 m) in 4 min, or 100 m/min. In Section 1 he goes 300 m in 4 min, or 75 m/min. In Section 2 the line is flat, so he is stopped.' });

  Q.push({ id: 'MF2-08', wk: 2, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The speed-time graph shows a car\'s trip. During which time interval does the car move at a constant velocity?',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Speed (m/s)', xmax: 20, xstep: 5, ymax: 25, ystep: 5, series: [{ pts: [[0, 0], [5, 20], [15, 20], [20, 0]], dots: false }] })),
    o: [['0 to 5 s', 'M_ACCELSPEED'], ['5 to 15 s', null], ['15 to 20 s', 'M_ACCELSPEED'], ['The car never moves at a constant velocity.', 'M_DTVT']],
    k: 1,
    why: 'On a speed-time graph a flat line above zero means the speed is not changing. From 5 to 15 s the car holds 20 m/s. From 0 to 5 s it speeds up, and from 15 to 20 s it slows to a stop. (A flat line here does NOT mean stopped, because this is not a distance-time graph.)' });

  Q.push({ id: 'MF2-09', wk: 2, std: 'S8P3.a', dok: 3, t: 'mc', p: 1, fixed: true,
    stem: 'A student looks at this graph and says, "The car drove up a hill and then down the other side." Which response is correct?',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Speed (m/s)', xmax: 20, xstep: 5, ymax: 25, ystep: 5, series: [{ pts: [[0, 0], [10, 20], [20, 0]], dots: false }] })),
    o: [['The graph does not show a hill. It shows the car speeding up for 10 s and then slowing down to a stop.', null],
        ['The student is correct, because the line goes up and then down.', 'M_GRAPHPIC'],
        ['The graph shows the car moving away from home and then coming back.', 'M_DTVT'],
        ['The graph shows the car stopped at 10 s.', 'M_READ']],
    k: 0,
    why: 'A motion graph is not a picture of the road. The y-axis is speed, so the line rising means the speed increases, and the line falling means the speed decreases. At 10 s the car is going its fastest, 20 m/s.' });

  Q.push({ id: 'MF2-10', wk: 2, std: 'S8P3.a', dok: 2, t: 'mc', p: 1,
    stem: 'A skateboarder rolls down a ramp. A student records her speed every second. Which statement describes the pattern in the data?',
    fig: one(FIG.table(['Time (s)', '0', '1', '2', '3'], [['Speed (m/s)', '0', '2', '4', '6']])),
    o: [['Her speed increases by 2 m/s each second, so she is accelerating.', null],
        ['Her speed is constant at 2 m/s.', 'M_READ'],
        ['She is slowing down by 2 m/s each second.', 'M_READ'],
        ['She travels 6 m in all.', 'M_DTVT']],
    k: 0,
    why: 'The speed goes 0, 2, 4, 6: it rises by the same amount each second. A changing speed is acceleration. The table gives speed, not distance, so "6 m in all" misreads it.' });

  Q.push({ id: 'MF2-11', wk: 2, std: 'S8P3.a', dok: 2, t: 'ms', p: 1, pick: 2, fixed: true,
    stem: 'Which <b>TWO</b> graphs show an object that is accelerating?',
    fig: FIG.panels([
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Distance', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 0], [4, 36]], dots: false }] }), cap: 'Graph A' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Distance', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 0], [1, 2.2], [2, 9], [3, 20], [4, 36]], dots: false }] }), cap: 'Graph B' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Speed', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 20], [4, 20]], dots: false }] }), cap: 'Graph C' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Speed', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 4], [4, 36]], dots: false }] }), cap: 'Graph D' }]),
    o: [['Graph A', 'M_DTVT'], ['Graph B', null], ['Graph C', 'M_DTVT'], ['Graph D', null]],
    k: [1, 3],
    why: 'Graph B curves upward, so the object covers more distance each second (speeding up). Graph D shows speed rising. Graph A is a straight distance line (constant speed), and Graph C is a flat speed line (constant speed).' });

  Q.push({ id: 'MF2-12', wk: 2, std: 'S8P3.a', dok: 3, t: 'dd', p: 2, fixed: true,
    stem: 'The distance-time graph shows Runner P and Runner Q.',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Distance (m)', xmax: 10, xstep: 2, ymax: 50, ystep: 10,
      series: [{ pts: [[0, 0], [6, 42], [10, 42]], label: 'P', dots: false }, { pts: [[0, 0], [10, 30]], label: 'Q', dots: false }] })),
    cloze: 'For the first 6 seconds, Runner P has a {0} speed than Runner Q because P\'s line is {1}. From 6 s to 10 s, Runner P {2}.',
    blanks: [{ o: ['greater', 'smaller', 'equal'], k: 0 }, { o: ['steeper', 'less steep', 'higher on the page at 0 s'], k: 0 }, { o: ['is stopped', 'keeps a constant speed', 'speeds up'], k: 0 }],
    why: 'P\'s line is steeper for the first 6 s (7 m/s compared with Q\'s 3 m/s), so P is faster. After 6 s, P\'s line is flat at 42 m, so P is not moving.' });

  /* ---------------- WEEK 3: Balanced and Unbalanced Forces (S8P3.b) ---------------- */
  Q.push({ id: 'MF3-01', wk: 3, std: 'S8P3.b', dok: 1, t: 'mc', p: 1,
    stem: 'Which statement best describes a force?',
    o: [['A push or a pull on an object', null], ['The amount of matter in an object', 'M_MASSWEIGHT'], ['How fast an object is moving', 'M_MOTIONFORCE'], ['The energy stored in an object', 'M_MOTIONFORCE']],
    k: 0,
    why: 'A force is a push or a pull. Mass is the amount of matter, speed is how fast, and stored energy is potential energy.' });

  Q.push({ id: 'MF3-02', wk: 3, std: 'S8P3.b', dok: 1, t: 'mc', p: 1,
    stem: 'What is the SI unit used to measure force?',
    o: [['newton (N)', null], ['kilogram (kg)', 'M_MASSWEIGHT'], ['meter per second (m/s)', 'M_CALC'], ['joule (J)', 'M_CALC']],
    k: 0,
    why: 'Force is measured in newtons. Kilograms measure mass, m/s measures speed, and joules measure energy.' });

  Q.push({ id: 'MF3-03', wk: 3, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'A box is at rest on the floor. Two students push on it with the forces shown. What happens to the box?',
    fig: one(FD({ ground: true, obj: 'Box', forces: [{ dir: 'right', n: 20 }, { dir: 'left', n: 20 }], scale: 3 })),
    o: [['The box stays at rest because the forces are balanced.', null],
        ['The box moves to the right because both students push.', 'M_NETADD'],
        ['The box moves at a slow, steady speed.', 'M_MOTIONFORCE'],
        ['The box moves to the left because the left force is listed last.', 'M_NETDIR']],
    k: 0,
    why: 'Equal forces in opposite directions are balanced, so the net force is 0 N. Balanced forces do not change motion, so the box stays at rest.' });

  Q.push({ id: 'MF3-04', wk: 3, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'A wagon is at rest. The diagram shows the forces acting on it. What happens to the wagon?',
    fig: one(FD({ ground: true, obj: 'Wagon', forces: [{ dir: 'right', n: 30 }, { dir: 'left', n: 10 }], scale: 2.5 })),
    o: [['It starts moving to the right because the net force is 20 N to the right.', null],
        ['It starts moving to the right because the net force is 40 N to the right.', 'M_NETADD'],
        ['It starts moving to the left because the net force is 20 N to the left.', 'M_NETDIR'],
        ['It stays at rest because two forces act on it.', 'M_BALSTILL']],
    k: 0,
    why: 'Opposite forces subtract: 30 N &minus; 10 N = 20 N toward the larger force (right). An unbalanced force changes motion, so the wagon starts moving right.' });

  Q.push({ id: 'MF3-05', wk: 3, std: 'S8P3.b', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Decide whether the forces on each object are <b>balanced</b> or <b>unbalanced</b>.',
    cols: ['Situation', 'Forces'],
    rows: ['A book rests on a table.', 'A car drives at a steady 50 km/h on a straight road.', 'A soccer ball is kicked and starts to move.', 'A bike slows down and stops.'],
    chips: ['Balanced', 'Unbalanced'],
    k: [0, 0, 1, 1],
    why: 'Balanced forces mean no change in motion: the book stays at rest, and the car keeps the same speed and direction. Unbalanced forces change motion: the ball starts moving, and the bike slows down.' });

  Q.push({ id: 'MF3-06', wk: 3, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'A book slides to the right across a table and slows down. In which direction does friction act on the book?',
    o: [['To the left, opposite the motion', null], ['To the right, in the direction of motion', 'M_FRICTION'], ['Straight down, toward the table', 'M_FRICTION'], ['Friction does not act on a moving book.', 'M_FRICTION']],
    k: 0,
    why: 'Friction acts along the surfaces in contact, opposite the direction of sliding. Friction to the left is the unbalanced force that slows the book.' });

  Q.push({ id: 'MF3-07', wk: 3, std: 'S8P3.b', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'Two teams play tug-of-war. Team A pulls left with 450 N. Team B pulls right with 450 N.',
    fig: one(FD({ obj: 'Rope knot', forces: [{ dir: 'left', n: 450, label: 'Team A: 450 N' }, { dir: 'right', n: 450, label: 'Team B: 450 N' }], scale: 0.3, w: 440, bw: 90 })),
    parts: [
      { q: 'Part A: What happens to the knot in the middle of the rope?',
        o: [['It does not move.', null], ['It moves to the left.', 'M_NETDIR'], ['It moves to the right.', 'M_NETDIR'], ['It moves back and forth at a steady speed.', 'M_MOTIONFORCE']], k: 0 },
      { q: 'Part B: Which statement explains the answer to Part A?',
        o: [['The forces are equal and opposite, so the net force is 0 N and the motion does not change.', null],
            ['The forces add up to 900 N, which is too much for the rope to move.', 'M_NETADD'],
            ['Each team\'s force cancels the other because they are an action-reaction pair.', 'M_PAIRCANCEL'],
            ['Friction from the ground is stronger than both teams.', 'M_FRICTION']], k: 0 }],
    why: 'Part A: The knot stays still. Part B: Both forces act on the same rope, are equal, and point in opposite directions, so they are balanced (net force 0 N). They are not a third-law pair, because a third-law pair acts on two different objects.' });

  Q.push({ id: 'MF3-08', wk: 3, std: 'S8P3.b', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'Which <b>TWO</b> things can an unbalanced force do to a moving object?',
    o: [['Change its speed', null], ['Change its direction', null], ['Keep it moving at the same velocity', 'M_MOTIONFORCE'], ['Increase its mass', 'M_FMA'], ['Remove the force of gravity on it', 'M_NOFORCE']],
    k: [0, 1],
    why: 'An unbalanced (net) force changes velocity: speed, direction, or both. Keeping the same velocity happens when forces are balanced. A force does not change an object\'s mass or turn off gravity.' });

  Q.push({ id: 'MF3-09', wk: 3, std: 'S8P3.b', dok: 3, t: 'mc', p: 1,
    stem: 'A hockey puck slides across smooth ice at a constant velocity. A student claims, "There must be a force pushing the puck forward to keep it moving." Which statement best evaluates the claim?',
    o: [['The claim is incorrect. The puck moves at a constant velocity, so the forces on it are balanced and no forward force is needed.', null],
        ['The claim is correct. Every moving object needs a forward force.', 'M_MOTIONFORCE'],
        ['The claim is correct. The ice pushes the puck forward.', 'M_FRICTION'],
        ['The claim is incorrect. No forces at all act on the puck.', 'M_NOFORCE']],
    k: 0,
    why: 'Newton\'s first law: an object in motion stays in motion at the same velocity unless an unbalanced force acts. Gravity and the ice\'s upward push still act on the puck, but they balance, so the puck keeps moving at a constant velocity.' });

  Q.push({ id: 'MF3-10', wk: 3, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'A ball falls toward the ground. The diagram shows the forces on the ball at one moment. What is happening to the ball\'s motion at that moment?',
    fig: one(FD({ obj: 'Ball', forces: [{ dir: 'down', n: 5, label: 'Gravity: 5 N' }, { dir: 'up', n: 2, label: 'Air resistance: 2 N' }], scale: 8, h: 230, w: 300 })),
    o: [['It is speeding up, because the net force is 3 N downward.', null],
        ['It is slowing down, because air resistance pushes up.', 'M_NETDIR'],
        ['It moves at a constant speed, because two forces act on it.', 'M_BALSTILL'],
        ['It is speeding up, because the net force is 7 N downward.', 'M_NETADD']],
    k: 0,
    why: '5 N down &minus; 2 N up = 3 N down. The net force points in the direction of motion, so the ball speeds up.' });

  Q.push({ id: 'MF3-11', wk: 3, std: 'S8P3.b', dok: 2, t: 'dd', p: 1,
    cloze: 'A car moves at a constant speed in a straight line. The forces on the car are {0}, so the net force on the car is {1}.',
    blanks: [{ o: ['balanced', 'unbalanced'], k: 0 }, { o: ['zero', 'greater than zero, forward', 'greater than zero, backward'], k: 0 }],
    why: 'Constant speed in a straight line means no change in velocity. No change in velocity means balanced forces and a net force of zero. The engine\'s push balances friction and air resistance.' });

  /* ---------------- WEEK 4: Net Force and Forces in Action (S8P3.b) ---------------- */
  Q.push({ id: 'MF4-01', wk: 4, std: 'S8P3.b', dok: 1, t: 'mc', p: 1,
    stem: 'What is the net force on an object?',
    o: [['The combination of all the forces acting on the object', null], ['The largest single force acting on the object', 'M_NETDIR'], ['The force of gravity on the object', 'M_MASSWEIGHT'], ['The force the object exerts on other objects', 'M_PAIRCANCEL']],
    k: 0,
    why: 'Net force is the overall force after all the forces on an object are combined (added if they point the same way, subtracted if they point opposite ways).' });

  Q.push({ id: 'MF4-02', wk: 4, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'Two students push a stalled car to the right. One pushes with 250 N, and the other pushes with 150 N. Ignore friction. What is the net force on the car?',
    o: [['400 N to the right', null], ['100 N to the right', 'M_NETADD'], ['250 N to the right', 'M_NETDIR'], ['0 N', 'M_BALSTILL']],
    k: 0,
    why: 'Forces in the same direction add: 250 N + 150 N = 400 N to the right.' });

  Q.push({ id: 'MF4-03', wk: 4, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'What is the net force on the crate?',
    fig: one(FD({ ground: true, obj: 'Crate', forces: [{ dir: 'right', n: 60 }, { dir: 'left', n: 45 }], scale: 1.3 })),
    o: [['15 N to the right', null], ['105 N to the right', 'M_NETADD'], ['15 N to the left', 'M_NETDIR'], ['60 N to the right', 'M_NETDIR']],
    k: 0,
    why: 'Opposite forces subtract: 60 N &minus; 45 N = 15 N, toward the larger force (right).' });

  Q.push({ id: 'MF4-04', wk: 4, std: 'S8P3.b', dok: 2, t: 'dd', p: 2, fixed: true,
    stem: 'A cart is at rest. Three forces act on it, as shown.',
    fig: one(FD({ ground: true, obj: 'Cart', forces: [{ dir: 'right', n: 40, label: '40 N' }, { dir: 'left', n: 20, label: '15 N + 5 N' }], scale: 4.5, w: 440 }),
      '<div class="legend"><span>Two students pull left: one with 15 N and one with 5 N. One student pulls right with 40 N.</span></div>'),
    cloze: 'The net force on the cart is {0} to the {1}, so the cart {2}.',
    blanks: [{ o: ['20 N', '60 N', '30 N', '0 N'], k: 0 }, { o: ['right', 'left'], k: 0 }, { o: ['starts moving right', 'starts moving left', 'stays at rest'], k: 0 }],
    why: 'The left forces add: 15 N + 5 N = 20 N left. Then 40 N right &minus; 20 N left = 20 N right. An unbalanced force to the right starts the cart moving right.' });

  Q.push({ id: 'MF4-05', wk: 4, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Each diagram shows the forces on a box that is at rest. Which box will start to move to the LEFT?',
    fig: FIG.panels([
      { svg: FD({ w: 230, h: 150, obj: 'Box', forces: [{ dir: 'right', n: 10 }, { dir: 'left', n: 10 }], scale: 3.5, bw: 50, bh: 40 }), cap: 'Box A' },
      { svg: FD({ w: 230, h: 150, obj: 'Box', forces: [{ dir: 'right', n: 15 }, { dir: 'left', n: 5 }], scale: 3.5, bw: 50, bh: 40 }), cap: 'Box B' },
      { svg: FD({ w: 230, h: 150, obj: 'Box', forces: [{ dir: 'right', n: 5 }, { dir: 'left', n: 15 }], scale: 3.5, bw: 50, bh: 40 }), cap: 'Box C' },
      { svg: FD({ w: 230, h: 150, obj: 'Box', forces: [{ dir: 'up', n: 10 }, { dir: 'down', n: 10 }], scale: 3, bw: 50, bh: 40 }), cap: 'Box D' }]),
    o: [['Box A', 'M_BALSTILL'], ['Box B', 'M_NETDIR'], ['Box C', null], ['Box D', 'M_BALSTILL']],
    k: 2,
    why: 'Box C has 15 N left and 5 N right, a net force of 10 N left. Boxes A and D have balanced forces, so they stay at rest. Box B has a net force of 10 N to the right.' });

  Q.push({ id: 'MF4-06', wk: 4, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'A swimmer pushes backward on the pool wall with her feet. What does the wall do?',
    o: [['It pushes forward on the swimmer with an equal force.', null],
        ['It pushes forward on the swimmer with a smaller force, because the wall does not move.', 'M_BIGGER3'],
        ['It does not push, because walls cannot exert forces.', 'M_PAIRCANCEL'],
        ['It pushes backward on the swimmer with an equal force.', 'M_NETDIR']],
    k: 0,
    why: 'Newton\'s third law: when the swimmer pushes on the wall, the wall pushes on the swimmer with a force that is equal in size and opposite in direction. That forward push sends her across the pool.' });

  Q.push({ id: 'MF4-07', wk: 4, std: 'S8P3.b', dok: 3, t: 'mp', p: 2,
    stem: 'A large truck and a small car collide head-on.',
    parts: [
      { q: 'Part A: How does the force the truck exerts on the car compare with the force the car exerts on the truck?',
        o: [['The forces are equal in size.', null], ['The truck exerts a larger force.', 'M_BIGGER3'], ['The car exerts a larger force.', 'M_BIGGER3'], ['Only the truck exerts a force.', 'M_BIGGER3']], k: 0 },
      { q: 'Part B: The car\'s motion changes much more than the truck\'s motion. Which statement explains why?',
        o: [['The car has less mass, so the same size force gives it a greater change in motion.', null],
            ['The car received a bigger force than the truck.', 'M_BIGGER3'],
            ['The forces cancel on the truck but not on the car.', 'M_PAIRCANCEL'],
            ['The car has more inertia than the truck.', 'M_INERTIA']], k: 0 }],
    why: 'Part A: The two forces are a third-law pair, so they are always equal. Part B: The car has less mass (less inertia), so the same force changes its motion more. The truck\'s large mass resists the change.' });

  Q.push({ id: 'MF4-08', wk: 4, std: 'S8P3.b', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'A rocket launches straight up. Which <b>TWO</b> statements about the forces are correct?',
    o: [['The rocket pushes hot gases downward out of its engine.', null],
        ['The hot gases push the rocket upward.', null],
        ['The push on the gases and the push on the rocket cancel, so the rocket does not move.', 'M_PAIRCANCEL'],
        ['The rocket needs air below it to push against in order to rise.', 'M_PAIRCANCEL'],
        ['The force on the rocket is smaller than the force on the gases.', 'M_BIGGER3']],
    k: [0, 1],
    why: 'The rocket pushes the gases down, and the gases push the rocket up with an equal force. These forces act on different objects, so they do not cancel. Rockets work in space too, where there is no air.' });

  Q.push({ id: 'MF4-09', wk: 4, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'A student pushes the same box with the same 50 N force across two floors. The table shows the friction force on each floor. On which floor does the box speed up more, and why?',
    fig: one(FIG.table(['Floor', 'Push (N)', 'Friction (N)'], [['Tile', '50', '10'], ['Carpet', '50', '35']])),
    o: [['Tile, because the net force is 40 N there and only 15 N on carpet.', null],
        ['Carpet, because the friction force is larger.', 'M_FRICTION'],
        ['Both the same, because the push is 50 N on both floors.', 'M_NETDIR'],
        ['Tile, because the net force is 60 N there.', 'M_NETADD']],
    k: 0,
    why: 'Net force on tile = 50 &minus; 10 = 40 N. Net force on carpet = 50 &minus; 35 = 15 N. A larger net force on the same mass produces more acceleration.' });

  Q.push({ id: 'MF4-10', wk: 4, std: 'S8P3.b', dok: 3, t: 'mc', p: 1,
    stem: 'A student wants to find out how the type of surface affects the force of friction on a wooden block. Which plan would best answer her question?',
    o: [['Pull the same block at a steady speed across sandpaper, wood, and plastic with a spring scale, and record the force each time.', null],
        ['Pull a light block across sandpaper and a heavy block across plastic, and compare the forces.', 'M_DESIGN'],
        ['Pull the same block across sandpaper three times, pulling harder each time.', 'M_DESIGN'],
        ['Drop the block from three different heights onto each surface and measure the bounce.', 'M_DESIGN']],
    k: 0,
    why: 'Only the surface should change. The same block and a steady pulling speed keep the other variables the same, and the spring scale measures the force needed to overcome friction on each surface.' });

  Q.push({ id: 'MF4-11', wk: 4, std: 'S8P3.b', dok: 2, t: 'dnd', p: 2, reuse: false,
    stem: 'Match each action force to its reaction force (Newton\'s third law). One label is not used.',
    cols: ['Action force', 'Reaction force'],
    rows: ['A hammer pushes down on a nail.', 'A foot pushes forward on a ball.', 'Earth pulls down on a book.'],
    chips: ['The nail pushes up on the hammer.', 'The ball pushes backward on the foot.', 'The book pulls up on Earth.', 'The table pushes up on the book.'],
    k: [0, 1, 2],
    why: 'A third-law pair has the same two objects, reversed. The table pushing up on the book is a real force, but it is not the pair of Earth pulling the book. That pair is the book pulling up on Earth.' });

  /* ---------------- WEEK 5: Newton's Laws, Mass, and Inertia (S8P3.b, S8P3.c) ---------------- */
  Q.push({ id: 'MF5-01', wk: 5, std: 'S8P3.c', dok: 1, t: 'mc', p: 1,
    stem: 'What is inertia?',
    o: [['The tendency of an object to resist a change in its motion', null], ['A force that pushes moving objects forward', 'M_INERTIA'], ['The speed of an object', 'M_INERTIA'], ['The pull of gravity on an object', 'M_MASSWEIGHT']],
    k: 0,
    why: 'Inertia is resistance to a change in motion. It is not a force, and it depends on mass, not speed.' });

  Q.push({ id: 'MF5-02', wk: 5, std: 'S8P3.c', dok: 1, t: 'mc', p: 1,
    stem: 'A bowling ball and a soccer ball are the same size. Which statement about their inertia is correct?',
    o: [['The bowling ball has more inertia because it has more mass.', null], ['The soccer ball has more inertia because it bounces.', 'M_INERTIA'], ['They have the same inertia because they are the same size.', 'M_INERTIA'], ['Neither has inertia while sitting still.', 'M_INERTIA']],
    k: 0,
    why: 'Inertia depends on mass. The bowling ball has much more mass, so it is harder to start, stop, or turn. Objects at rest have inertia too.' });

  Q.push({ id: 'MF5-03', wk: 5, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'A school bus stops suddenly, and the students lurch forward in their seats. Which law explains this?',
    o: [['Newton\'s first law: the students\' bodies keep moving forward until a force stops them.', null],
        ['Newton\'s third law: the seats push the students forward.', 'M_PAIRCANCEL'],
        ['Newton\'s first law: the bus pushes the students forward when it stops.', 'M_MOTIONFORCE'],
        ['Newton\'s second law: the students gain mass when the bus stops.', 'M_FMA']],
    k: 0,
    why: 'The students were moving forward with the bus. When the bus stops, nothing pushes them forward; their inertia keeps them moving until the seatbelt or seat stops them.' });

  Q.push({ id: 'MF5-04', wk: 5, std: 'S8P3.c', dok: 2, t: 'mc', p: 1,
    stem: 'A shopper pushes an empty cart and then a full cart with the same force. Which statement is correct?',
    o: [['The empty cart accelerates more because it has less mass.', null], ['The full cart accelerates more because it has more mass.', 'M_FMA'], ['Both carts accelerate the same because the force is the same.', 'M_FMA'], ['Neither cart accelerates because the force is balanced.', 'M_BALSTILL']],
    k: 0,
    why: 'With the same force, less mass means more acceleration. The full cart has more mass (more inertia), so it speeds up less.' });

  Q.push({ id: 'MF5-05', wk: 5, std: 'S8P3.c', dok: 2, t: 'mc', p: 1,
    stem: 'Students measured the force needed to give carts of different mass the same acceleration. Based on the pattern, what force is needed for the 4 kg cart?',
    fig: one(FIG.table(['Cart mass (kg)', 'Force needed (N)'], [['1', '2'], ['2', '4'], ['3', '6'], ['4', '?']])),
    o: [['8 N', null], ['6 N', 'M_READ'], ['2 N', 'M_FMA'], ['16 N', 'M_CALC']],
    k: 0,
    why: 'Each extra 1 kg needs 2 more newtons; the force is always 2 times the mass. So 4 kg needs 8 N. Force needed is proportional to mass.' });

  Q.push({ id: 'MF5-06', wk: 5, std: 'S8P3.c', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'Students pushed three carts with the SAME force and measured each cart\'s acceleration.',
    fig: one(FIG.table(['Cart mass (kg)', 'Acceleration (m/s<sup>2</sup>)'], [['1', '6'], ['2', '3'], ['4', '1.5']])),
    parts: [
      { q: 'Part A: Which claim is best supported by the data?',
        o: [['With the same force, a cart with more mass has less acceleration.', null],
            ['With the same force, a cart with more mass has more acceleration.', 'M_FMA'],
            ['Mass has no effect on acceleration.', 'M_READ'],
            ['Heavier carts need less force to move.', 'M_FMA']], k: 0 },
      { q: 'Part B: Which evidence from the data best supports the claim in Part A?',
        o: [['When the mass doubles from 1 kg to 2 kg, the acceleration is cut in half from 6 to 3 m/s<sup>2</sup>.', null],
            ['The 4 kg cart has the largest number in the table.', 'M_READ'],
            ['All three carts accelerated.', 'M_OVER'],
            ['The 1 kg cart had an acceleration of 6 m/s<sup>2</sup>.', 'M_OVER']], k: 0 }],
    why: 'Part A: More mass, less acceleration (same force). Part B: Doubling the mass halves the acceleration (6 to 3, and 3 to 1.5). That shows the pattern, not just one value. This is why a larger mass needs a larger force to get the same acceleration.' });

  Q.push({ id: 'MF5-07', wk: 5, std: 'S8P3.c', dok: 2, t: 'dd', p: 1,
    cloze: 'To give a loaded truck the same acceleration as an empty truck, the engine must apply {0} force, because the loaded truck has more {1}.',
    blanks: [{ o: ['more', 'less', 'the same'], k: 0 }, { o: ['mass', 'speed', 'friction'], k: 0 }],
    why: 'The force needed to accelerate an object is proportional to its mass. More mass (more inertia) means more force for the same acceleration.' });

  Q.push({ id: 'MF5-08', wk: 5, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The graph shows the net force on a 2 kg cart and the cart\'s acceleration. If the net force doubles from 4 N to 8 N, what happens to the acceleration?',
    fig: one(G({ xlab: 'Net force (N)', ylab: 'Acceleration (m/s²)', xmax: 10, xstep: 2, ymax: 5, ystep: 1, series: [{ pts: [[0, 0], [2, 1], [4, 2], [6, 3], [8, 4], [10, 5]] }] })),
    o: [['It doubles from 2 m/s<sup>2</sup> to 4 m/s<sup>2</sup>.', null], ['It is cut in half.', 'M_FMA'], ['It stays the same.', 'M_FMA'], ['It increases by 4 m/s<sup>2</sup>.', 'M_READ']],
    k: 0,
    why: 'Newton\'s second law: for the same mass, acceleration increases in proportion to the net force. The graph shows 4 N gives 2 m/s<sup>2</sup> and 8 N gives 4 m/s<sup>2</sup>.' });

  Q.push({ id: 'MF5-09', wk: 5, std: 'S8P3.c', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'Which <b>TWO</b> examples are best explained by inertia?',
    o: [['A tablecloth is pulled away quickly, and the dishes stay on the table.', null],
        ['A seat belt holds a passenger in place when a car stops suddenly.', null],
        ['A magnet pulls a paper clip across a desk.', 'M_INERTIA'],
        ['A ball rolls faster down a steeper ramp.', 'M_INERTIA'],
        ['A balloon rubbed on hair sticks to a wall.', 'M_INERTIA']],
    k: [0, 1],
    why: 'The dishes resist the change in motion and stay put. The passenger keeps moving forward when the car stops, so the seat belt must supply the force. The other examples are caused by magnetism, gravity, and static electricity.' });

  Q.push({ id: 'MF5-10', wk: 5, std: 'S8P3.b', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Match each example to the Newton\'s law it best shows.',
    cols: ['Example', 'Law'],
    rows: ['A soccer ball sits still until a player kicks it.', 'A harder kick makes the ball speed up more.', 'The ball pushes back on the player\'s foot.', 'A puck keeps sliding across smooth ice.'],
    chips: ['First law', 'Second law', 'Third law'],
    k: [0, 1, 2, 0],
    why: 'First law: objects keep their state of motion unless a net force acts (the ball at rest, the sliding puck). Second law: more force gives more acceleration. Third law: forces come in equal and opposite pairs.' });

  Q.push({ id: 'MF5-11', wk: 5, std: 'S8P3.c', dok: 3, t: 'mc', p: 1,
    stem: 'An astronaut has a mass of 70 kg on Earth. She travels to the Moon, where gravity is weaker. Which statement is correct?',
    o: [['Her mass and inertia stay the same, but her weight is less.', null],
        ['Her mass, inertia, and weight are all less.', 'M_MASSWEIGHT'],
        ['Her weight stays the same, but her mass is less.', 'M_MASSWEIGHT'],
        ['She has no inertia on the Moon because gravity is weaker.', 'M_INERTIA']],
    k: 0,
    why: 'Mass is the amount of matter and does not depend on location, so her inertia is the same. Weight is the pull of gravity, which is weaker on the Moon, so her weight is less.' });

  Q.push({ id: 'MF5-12', wk: 5, std: 'S8P3.c', dok: 3, t: 'mc', p: 1,
    stem: 'A student wants evidence that the force needed to accelerate an object depends on its mass. Which investigation would give the best evidence?',
    o: [['Measure the force needed to give carts of 1 kg, 2 kg, and 3 kg the same acceleration on the same surface.', null],
        ['Push one 2 kg cart with three different forces on three different surfaces.', 'M_DESIGN'],
        ['Measure how far carts of 1 kg, 2 kg, and 3 kg roll after different students push them.', 'M_DESIGN'],
        ['Measure the speed of one cart on a ramp at three different heights.', 'M_DESIGN']],
    k: 0,
    why: 'To test mass, change only the mass and keep the acceleration and surface the same, then measure the force needed. The other plans change more than one variable or do not change mass at all.' });

  Q.push({ id: 'MF5-13', wk: 5, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The diagram shows the horizontal forces on a car on a highway. Which statement describes the car\'s motion?',
    fig: one(FD({ ground: true, obj: 'Car', forces: [{ dir: 'right', n: 3000, label: 'Engine: 3,000 N' }, { dir: 'left', n: 3000, label: 'Friction + air: 3,000 N' }], scale: 0.05, w: 480, bw: 70 })),
    o: [['The car moves at a constant speed in a straight line, or stays at rest.', null],
        ['The car must be speeding up because the engine is pushing.', 'M_MOTIONFORCE'],
        ['The car must be slowing down because friction is acting.', 'M_FRICTION'],
        ['The car must be stopped because the forces are balanced.', 'M_BALSTILL']],
    k: 0,
    why: 'The forces are balanced (net force 0 N), so the car\'s velocity does not change. If it was already moving, it keeps a constant speed in a straight line. Balanced does not have to mean stopped.' });

  Q.push({ id: 'MF5-14', wk: 5, std: 'S8P3.c', dok: 3, t: 'mp', p: 2,
    stem: 'Two students push identical sleds across the same snow. Sled 1 is empty. Sled 2 carries a passenger, so its total mass is twice the mass of Sled 1. Both students want their sleds to reach the same speed in the same amount of time.',
    parts: [
      { q: 'Part A: Which student must push with the greater force?',
        o: [['The student pushing Sled 2', null], ['The student pushing Sled 1', 'M_FMA'], ['They push with the same force.', 'M_FMA'], ['It cannot be decided without the sleds\' speeds.', 'M_READ']], k: 0 },
      { q: 'Part B: Which statement best supports the answer to Part A?',
        o: [['Sled 2 has more mass and more inertia, so it needs about twice the force for the same acceleration.', null],
            ['Sled 2 has less inertia because it has a passenger to help.', 'M_INERTIA'],
            ['Sled 1 has more friction because it is lighter.', 'M_FRICTION'],
            ['Force does not depend on mass, only on speed.', 'M_FMA']], k: 0 }],
    why: 'Part A: Sled 2. Part B: The force needed to accelerate an object is proportional to its mass. Twice the mass means about twice the force for the same acceleration (ignoring small differences in friction).' });

  /* ---------------- WEEK 6: Review and Unit Assessment (S8P3.a to c) ---------------- */
  Q.push({ id: 'MF6-01', wk: 6, std: 'S8P3.a', dok: 2, t: 'mc', p: 1,
    stem: 'A train travels 240 km in 3 hours. What is its average speed?',
    o: [['80 km/h', null], ['720 km/h', 'M_CALC'], ['237 km/h', 'M_CALC'], ['0.0125 km/h', 'M_CALC']],
    k: 0,
    why: '240 km &divide; 3 h = 80 km/h.' });

  Q.push({ id: 'MF6-02', wk: 6, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The graph shows two delivery robots, R and S. Which statement is supported by the graph?',
    fig: one(G({ xlab: 'Time (min)', ylab: 'Distance (m)', xmax: 10, xstep: 2, ymax: 100, ystep: 20,
      series: [{ pts: [[0, 0], [2, 40], [8, 40], [10, 80]], label: 'R', dots: false, labelAt: [10, 80] }, { pts: [[0, 0], [10, 60]], label: 'S', dots: false, labelAt: [10, 60], ldy: 16 }] })),
    o: [['Robot R was stopped for 6 minutes, but it still traveled farther than Robot S.', null],
        ['Robot S was stopped from 2 to 8 minutes.', 'M_READ'],
        ['Robot R moved at a constant speed for the whole trip.', 'M_FLATLINE'],
        ['Robot S was faster than Robot R from 0 to 2 minutes.', 'M_SLOPE']],
    k: 0,
    why: 'Robot R\'s line is flat from 2 to 8 min, so R is stopped for 6 min. At 10 min R is at 80 m and S is at 60 m. From 0 to 2 min, R\'s line is steeper, so R was faster then.' });

  Q.push({ id: 'MF6-03', wk: 6, std: 'S8P3.a', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'The speed-time graph shows an elevator moving up from the first floor.',
    fig: one(G({ xlab: 'Time (s)', ylab: 'Speed (m/s)', xmax: 12, xstep: 2, ymax: 4, ystep: 1, series: [{ pts: [[0, 0], [2, 3], [10, 3], [12, 0]], dots: false }] })),
    parts: [
      { q: 'Part A: During which time interval is the elevator slowing down?',
        o: [['10 to 12 s', null], ['0 to 2 s', 'M_ACCELSPEED'], ['2 to 10 s', 'M_DTVT'], ['The elevator never slows down.', 'M_READ']], k: 0 },
      { q: 'Part B: Which description of the elevator from 2 s to 10 s is correct?',
        o: [['It moves up at a constant 3 m/s, so it is not accelerating.', null],
            ['It is stopped between floors.', 'M_DTVT'],
            ['It is accelerating because it is moving.', 'M_ACCELSPEED'],
            ['It travels 3 m in all.', 'M_READ']], k: 0 }],
    why: 'Part A: The speed falls from 3 m/s to 0 from 10 to 12 s. Part B: From 2 to 10 s the line is flat at 3 m/s on a SPEED graph, so the elevator moves at a constant speed and is not accelerating.' });

  Q.push({ id: 'MF6-04', wk: 6, std: 'S8P3.a', dok: 2, t: 'dd', p: 1,
    cloze: 'A car turns a corner at a constant 20 km/h. The car {0} accelerating, because its {1} is changing.',
    blanks: [{ o: ['is', 'is not'], k: 0 }, { o: ['direction', 'mass', 'speed'], k: 0 }],
    why: 'Acceleration is any change in velocity. The speed stays 20 km/h, but the direction changes around the corner, so the velocity changes and the car is accelerating.' });

  Q.push({ id: 'MF6-05', wk: 6, std: 'S8P3.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Four forces act on a sled. What is the net force on the sled?',
    fig: one(FD({ ground: true, obj: 'Sled', forces: [{ dir: 'right', n: 50 }, { dir: 'left', n: 30 }, { dir: 'up', n: 20 }, { dir: 'down', n: 20 }], scale: 1.1, h: 220 })),
    o: [['20 N to the right', null], ['120 N to the right', 'M_NETADD'], ['80 N to the right', 'M_NETADD'], ['0 N', 'M_BALSTILL']],
    k: 0,
    why: 'Up and down: 20 N &minus; 20 N = 0. Left and right: 50 N &minus; 30 N = 20 N right. So the net force is 20 N to the right.' });

  Q.push({ id: 'MF6-06', wk: 6, std: 'S8P3.b', dok: 2, t: 'mc', p: 1,
    stem: 'A skydiver falls until the upward force of air resistance becomes equal to her weight. What happens to her motion after that?',
    o: [['She falls at a constant speed.', null], ['She keeps speeding up.', 'M_MOTIONFORCE'], ['She stops in midair.', 'M_BALSTILL'], ['She starts moving upward.', 'M_NETDIR']],
    k: 0,
    why: 'When air resistance equals her weight, the forces are balanced and the net force is zero. Her velocity no longer changes, so she falls at a constant speed.' });

  Q.push({ id: 'MF6-07', wk: 6, std: 'S8P3.b', dok: 3, t: 'ms', p: 1, pick: 2,
    stem: 'A student tosses a ball straight up. It rises, stops for an instant at the top, and falls back down. Which <b>TWO</b> statements are correct? Ignore air resistance.',
    o: [['Gravity pulls down on the ball the whole time, even at the top.', null],
        ['The ball slows down on the way up because gravity acts opposite its motion.', null],
        ['At the top, no forces act on the ball.', 'M_NOFORCE'],
        ['The force from the student\'s hand keeps pushing the ball up after it leaves her hand.', 'M_MOTIONFORCE'],
        ['The ball speeds up on the way up because it has inertia.', 'M_INERTIA']],
    k: [0, 1],
    why: 'After the toss, the only force is gravity (downward). On the way up it is opposite the motion, so the ball slows. At the top the ball stops for an instant, but gravity is still acting, which is why it falls back.' });

  Q.push({ id: 'MF6-08', wk: 6, std: 'S8P3.c', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'A student pushes a cart. Decide whether each change makes the cart\'s acceleration <b>increase</b> or <b>decrease</b>.',
    cols: ['Change', 'Acceleration'],
    rows: ['Push harder, same cart', 'Add bricks to the cart, same push', 'Roll onto rough carpet, same push', 'Take the bricks out, same push'],
    chips: ['Increases', 'Decreases'],
    k: [0, 1, 1, 0],
    why: 'More net force means more acceleration. More mass means less acceleration for the same force. Rough carpet adds friction, which lowers the net force. Removing mass raises the acceleration.' });

  Q.push({ id: 'MF6-09', wk: 6, std: 'S8P3.c', dok: 2, t: 'mc', p: 1,
    stem: 'Each vehicle is moving at 15 m/s. Which one would need the greatest force to stop it in 5 seconds?',
    fig: one(FIG.table(['Vehicle', 'Mass (kg)'], [['Bicycle with rider', '90'], ['Golf cart', '400'], ['Car', '1,500'], ['Pickup truck', '2,500']])),
    o: [['Pickup truck', null], ['Bicycle with rider', 'M_FMA'], ['Car', 'M_READ'], ['All need the same force because they have the same speed.', 'M_FMA']],
    k: 0,
    why: 'All four need the same change in velocity in the same time, so the force needed is proportional to mass. The pickup truck has the most mass and the most inertia.' });

  Q.push({ id: 'MF6-10', wk: 6, std: 'S8P3.b', dok: 3, t: 'mp', p: 2,
    stem: 'An astronaut floats in space outside the space station. She throws a wrench away from her body.',
    parts: [
      { q: 'Part A: What happens to the astronaut?',
        o: [['She moves in the opposite direction from the wrench.', null], ['She stays still because there is no air to push against.', 'M_PAIRCANCEL'], ['She moves in the same direction as the wrench.', 'M_NETDIR'], ['She floats in place because there is no gravity in space.', 'M_NOFORCE']], k: 0 },
      { q: 'Part B: Which statement explains the answer to Part A?',
        o: [['She pushes on the wrench, and the wrench pushes back on her with an equal and opposite force.', null],
            ['The wrench pulls her along with it.', 'M_NETDIR'],
            ['The forces cancel because they are equal, so nothing moves.', 'M_PAIRCANCEL'],
            ['She has more inertia, so the wrench\'s force on her is smaller.', 'M_BIGGER3']], k: 0 }],
    why: 'Part A: She moves the opposite way. Part B: Newton\'s third law: the wrench pushes back on her with an equal force. The forces act on two different objects, so they do not cancel. She moves more slowly than the wrench because she has more mass.' });

  Q.push({ id: 'MF6-11', wk: 6, std: 'S8P3.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Which graph shows an object that is slowing down?',
    fig: FIG.panels([
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Speed', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 36], [4, 6]], dots: false }] }), cap: 'Graph A' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Speed', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 6], [4, 36]], dots: false }] }), cap: 'Graph B' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Distance', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 0], [4, 36]], dots: false }] }), cap: 'Graph C' },
      { svg: G({ w: 210, h: 160, xlab: 'Time', ylab: 'Speed', xmax: 4, xstep: 1, ymax: 40, ystep: 10, series: [{ pts: [[0, 20], [4, 20]], dots: false }] }), cap: 'Graph D' }]),
    o: [['Graph A', null], ['Graph B', 'M_ACCELSPEED'], ['Graph C', 'M_DTVT'], ['Graph D', 'M_DTVT']],
    k: 0,
    why: 'In Graph A the speed drops over time. Graph B shows speeding up, Graph C shows constant speed (straight distance line), and Graph D shows constant speed.' });

  Q.push({ id: 'MF6-12', wk: 6, std: 'S8P3.c', dok: 3, t: 'mc', p: 1,
    stem: 'A class used a spring scale to find the force needed to give wagons the same acceleration. Which conclusion is best supported by the data?',
    fig: one(FIG.table(['Wagon load', 'Total mass (kg)', 'Force needed (N)'], [['Empty', '5', '10'], ['One backpack', '10', '20'], ['Two backpacks', '15', '30']])),
    o: [['The force needed increases in proportion to the mass: doubling the mass doubles the force.', null],
        ['Heavier wagons need less force because they have more inertia.', 'M_FMA'],
        ['Every wagon will always need exactly 10 N more force for each backpack, on any surface.', 'M_OVER'],
        ['The mass of the wagon does not affect the force needed.', 'M_READ']],
    k: 0,
    why: 'Mass 5 to 10 kg (doubled) changes force 10 to 20 N (doubled); 15 kg needs 30 N. Force needed is proportional to mass. The "any surface" claim goes beyond what one set of measurements on one surface shows.' });
})();

/* ---------- spread the answer keys ----------
   Options are written with the key first for easy editing. This pass rotates each list so the keys land evenly
   on a, b, c, and d. Items whose options must stay in order (labels such as Graph A to D) are listed in KEEP_ORDER. */
(function () {
  var KEEP_ORDER = ['MF1-06', 'MF1-09', 'MF2-02', 'MF2-07', 'MF2-08', 'MF2-11', 'MF4-05', 'MF6-11'];
  var n = 0;
  function rot(list, r) { return list.slice(r).concat(list.slice(0, r)); }
  function moveKey(o, k, target) { var L = o.length, r = ((k - target) % L + L) % L; return { o: rot(o, r), k: (k - r + L) % L }; }
  Q.forEach(function (q) {
    if (KEEP_ORDER.indexOf(q.id) > -1) return;
    if (q.t === 'mc') { var m = moveKey(q.o, q.k, n++ % q.o.length); q.o = m.o; q.k = m.k; }
    else if (q.t === 'ms') { var L = q.o.length, r = (L - (n++ % L)) % L; q.o = rot(q.o, r); q.k = q.k.map(function (k) { return (k - r + L) % L; }).sort(function (a, b) { return a - b; }); }
    else if (q.t === 'mp') q.parts.forEach(function (p) { var m2 = moveKey(p.o, p.k, n++ % p.o.length); p.o = m2.o; p.k = m2.k; });
  });
})();

/* ---------- unit settings used by teacher.html ---------- */
var UNIT = {
  title: 'Grade 8 Science: Motion and Force Item Bank',
  sub: 'Unit 6 &middot; S8P3 &middot; ' + Q.length + ' Georgia Milestones-style items &middot; built from the six-week outline',
  bankTitle: 'Grade 8 Science: Unit 6 Motion and Force (S8P3) Item Bank',
  presetLabel: 'Start from a ready-made set:',
  titleHint: 'Quiz 1: Describing Motion and Motion Graphs',
  sizeHint: [10, 25, 'a two-week quiz is usually 10 to 15 items; the unit test about 25'],
  presets: [
    { label: 'Quiz 1 (end of Week 2): S8P3.a', title: 'Quiz 1: Describing Motion and Motion Graphs',
      ids: ['MF1-01', 'MF1-03', 'MF1-04', 'MF1-06', 'MF1-07', 'MF1-09', 'MF1-10', 'MF2-01', 'MF2-02', 'MF2-04', 'MF2-05', 'MF2-07', 'MF2-08'] },
    { label: 'Quiz 2 (end of Week 4): S8P3.b', title: 'Quiz 2: Balanced, Unbalanced, and Net Forces',
      ids: ['MF3-01', 'MF3-03', 'MF3-04', 'MF3-05', 'MF3-06', 'MF3-07', 'MF3-09', 'MF4-02', 'MF4-03', 'MF4-05', 'MF4-06', 'MF4-07', 'MF4-11'] },
    { label: 'Quiz 3 (end of Week 5): Newton\'s laws and inertia', title: 'Quiz 3: Newton\'s Laws, Mass, and Inertia',
      ids: ['MF5-01', 'MF5-02', 'MF5-03', 'MF5-04', 'MF5-05', 'MF5-06', 'MF5-07', 'MF5-10', 'MF5-11', 'MF5-13'] },
    { label: 'Unit 6 test (Week 6): S8P3.a to c', title: 'Unit 6 Test: Motion and Force',
      ids: ['MF6-01', 'MF1-02', 'MF2-06', 'MF6-02', 'MF2-11', 'MF6-03', 'MF6-04', 'MF2-12', 'MF6-11',
            'MF3-08', 'MF3-10', 'MF4-04', 'MF6-05', 'MF6-06', 'MF4-08', 'MF6-07', 'MF3-11', 'MF6-10', 'MF5-08',
            'MF5-09', 'MF6-08', 'MF6-09', 'MF5-12', 'MF5-14', 'MF6-12'] }
  ],
  mapIntro: '<p>Motion and Force (S8P3) is about <b>30% of the Grade 8 Science Milestones</b> by the state percentages on the curriculum map (Motion 15%, Force 15%). Every item is tagged to an S8P3 element and a Depth of Knowledge level. The three quizzes and the unit test do not share any items, so the unit test is all new questions for students.</p>'
};
