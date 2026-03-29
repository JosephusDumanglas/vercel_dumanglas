-- Exercise descriptions + instructions, expanded workouts & exercise library.
-- Safe to run on existing projects that already applied 20240329000000_init.sql

alter table public.exercises add column if not exists description text;
alter table public.exercises add column if not exists instructions text;

-- ---------------------------------------------------------------------------
-- Upsert original six exercises with copy
-- ---------------------------------------------------------------------------
insert into public.exercises (id, exercise_name, body_part, description, instructions)
values
  (
    '22222222-2222-2222-2222-222222222201'::uuid,
    'Push-ups',
    'chest',
    'A foundational bodyweight press that targets chest, shoulders, and triceps while engaging your core.',
    E'1. Start in a high plank, hands slightly wider than shoulders, body straight.\n2. Brace your core and squeeze glutes.\n3. Lower your chest until elbows reach about 90°.\n4. Press the floor away to return to the start.\n5. Keep neck neutral; breathe out on the way up.'
  ),
  (
    '22222222-2222-2222-2222-222222222202'::uuid,
    'Incline Push-ups',
    'chest',
    'A gentler push-up variant with hands elevated—great for building strength with less load on the upper body.',
    E'1. Place hands on a bench, table, or sturdy box—shoulder-width apart.\n2. Walk feet back into a straight line from head to heels.\n3. Lower your chest toward the edge with control.\n4. Push back up until arms are extended.\n5. Keep elbows at roughly 45° from your torso.'
  ),
  (
    '22222222-2222-2222-2222-222222222203'::uuid,
    'Squats',
    'legs',
    'A compound lower-body movement that trains quads, glutes, and hamstrings with no equipment.',
    E'1. Stand with feet about shoulder-width, toes slightly out.\n2. Brace your core and sit hips back as if into a chair.\n3. Descend until thighs are near parallel (or as low as comfortable).\n4. Drive through mid-foot and heels to stand tall.\n5. Keep chest lifted and knees tracking over toes.'
  ),
  (
    '22222222-2222-2222-2222-222222222204'::uuid,
    'Lunges',
    'legs',
    'A single-leg pattern that improves balance, hip stability, and leg strength.',
    E'1. Stand tall; step one foot forward into a comfortable stride.\n2. Lower until both knees bend near 90°.\n3. Front knee stays over ankle; back knee tracks toward the floor.\n4. Push through the front heel to return to standing.\n5. Repeat on the other side or alternate as programmed.'
  ),
  (
    '22222222-2222-2222-2222-222222222205'::uuid,
    'Plank',
    'core',
    'An isometric core hold that builds anti-extension strength and full-body tension.',
    E'1. Forearms or hands on the floor, elbows under shoulders.\n2. Extend legs; body forms a straight line head to heels.\n3. Squeeze glutes and pull ribs down—avoid sagging hips.\n4. Breathe steadily; hold for the prescribed time.\n5. Rest before form breaks.'
  ),
  (
    '22222222-2222-2222-2222-222222222206'::uuid,
    'Burpees',
    'full body',
    'A high-intensity full-body exercise combining squat, plank, and jump for conditioning.',
    E'1. Stand with feet hip-width.\n2. Squat down and place hands on the floor.\n3. Jump or step back to a plank position.\n4. Optional: add a push-up.\n5. Jump or step feet forward, then explode upward with a small hop.\n6. Land softly and move into the next rep.'
  )
on conflict (id) do update set
  exercise_name = excluded.exercise_name,
  body_part = excluded.body_part,
  description = excluded.description,
  instructions = excluded.instructions;

-- ---------------------------------------------------------------------------
-- New exercises
-- ---------------------------------------------------------------------------
insert into public.exercises (id, exercise_name, body_part, description, instructions)
values
  (
    '22222222-2222-2222-2222-222222222207'::uuid,
    'Glute Bridge',
    'legs',
    'Hip extension on the floor targeting glutes and hamstrings with minimal equipment.',
    E'1. Lie on your back, knees bent, feet flat hip-width apart.\n2. Press through heels and squeeze glutes to lift hips.\n3. Form a straight line from shoulders to knees at the top.\n4. Pause briefly; lower with control.\n5. Avoid overarching the low back—ribs stay down.'
  ),
  (
    '22222222-2222-2222-2222-222222222208'::uuid,
    'Mountain Climbers',
    'full body',
    'A dynamic plank variation that spikes heart rate while training core and shoulders.',
    E'1. Start in a high plank, hands under shoulders.\n2. Drive one knee toward your chest.\n3. Quickly switch legs in a running motion.\n4. Keep hips low and parallel to the floor.\n5. Maintain steady breathing throughout the set.'
  ),
  (
    '22222222-2222-2222-2222-222222222209'::uuid,
    'Dead Bug',
    'core',
    'A controlled core drill that teaches rib and pelvis stability against limb movement.',
    E'1. Lie on your back, arms toward the ceiling, hips and knees at 90°.\n2. Press low back gently into the floor.\n3. Slowly extend opposite arm and leg toward the floor.\n4. Return to start and switch sides.\n5. Move slowly—quality over speed.'
  ),
  (
    '22222222-2222-2222-2222-222222222210'::uuid,
    'Side Plank',
    'core',
    'Anti-lateral flexion hold for obliques and shoulder stability.',
    E'1. Lie on your side; forearm under shoulder, legs stacked or staggered.\n2. Lift hips so body forms a straight line.\n3. Reach top arm up or place on hip.\n4. Hold; breathe into your ribs without collapsing.\n5. Switch sides for equal time.'
  ),
  (
    '22222222-2222-2222-2222-222222222211'::uuid,
    'Superman',
    'back',
    'A simple posterior-chain exercise for lower back, glutes, and upper back endurance.',
    E'1. Lie face-down, arms extended overhead.\n2. Lift chest, arms, and legs slightly off the floor.\n3. Squeeze glutes and upper back—think “long spine.”\n4. Hold 1–2 seconds; lower with control.\n5. Avoid cranking the neck; gaze slightly down.'
  ),
  (
    '22222222-2222-2222-2222-222222222212'::uuid,
    'Russian Twists',
    'core',
    'Rotational core work for obliques; can be done with or without weight.',
    E'1. Sit, knees bent, heels on floor (or feet elevated for difficulty).\n2. Lean back slightly, spine tall, hands together at chest.\n3. Rotate torso to one side, then the other.\n4. Move from the ribcage, not just the arms.\n5. Keep breath steady; stop if lower back rounds.'
  ),
  (
    '22222222-2222-2222-2222-222222222213'::uuid,
    'Wall Sit',
    'legs',
    'An isometric quad burner using a wall for support—great for endurance.',
    E'1. Stand with back flat against a wall.\n2. Walk feet forward and slide down until thighs are near parallel.\n3. Knees above ankles; weight through whole foot.\n4. Hold the position; breathe calmly.\n5. Stand up slowly when time is complete.'
  ),
  (
    '22222222-2222-2222-2222-222222222214'::uuid,
    'Tricep Dips (chair)',
    'arms',
    'A bodyweight extension pattern for triceps and front of shoulders using a stable chair or bench.',
    E'1. Sit on the edge of a sturdy chair; hands beside hips, fingers forward.\n2. Slide forward until your weight is supported on your hands.\n3. Bend elbows to lower hips toward the floor.\n4. Press up until arms are straight—don’t lock aggressively.\n5. Keep shoulders down; stop if you feel sharp shoulder pain.'
  )
on conflict (id) do update set
  exercise_name = excluded.exercise_name,
  body_part = excluded.body_part,
  description = excluded.description,
  instructions = excluded.instructions;

-- ---------------------------------------------------------------------------
-- New workouts
-- ---------------------------------------------------------------------------
insert into public.workouts (id, workout_name, body_part, difficulty, description)
values
  (
    '11111111-1111-1111-1111-111111111103'::uuid,
    'Leg Day Power',
    'legs',
    'intermediate',
    'Strength-focused leg session with squats, lunges, bridges, and a wall sit finisher.'
  ),
  (
    '11111111-1111-1111-1111-111111111104'::uuid,
    'Core Builder',
    'core',
    'beginner',
    'Controlled core volume—planks, dead bugs, side planks, and twists for stability.'
  ),
  (
    '11111111-1111-1111-1111-111111111105'::uuid,
    'Upper Body Push Mix',
    'chest',
    'intermediate',
    'Horizontal pressing and triceps work using only bodyweight and a chair.'
  ),
  (
    '11111111-1111-1111-1111-111111111106'::uuid,
    'HIIT Metabolic Circuit',
    'full body',
    'advanced',
    'High-output rounds pairing burpees, mountain climbers, and squats for conditioning.'
  ),
  (
    '11111111-1111-1111-1111-111111111107'::uuid,
    'Active Recovery & Posture',
    'full body',
    'beginner',
    'Lower-intensity movement emphasizing back extension, core endurance, and glute activation.'
  ),
  (
    '11111111-1111-1111-1111-111111111108'::uuid,
    'Legs & Glutes Express',
    'legs',
    'beginner',
    'Short lower-body routine: squats, lunges, and glute bridges—ideal for busy days.'
  )
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Workout ↔ exercise links (new workouts)
-- ---------------------------------------------------------------------------
insert into public.workout_exercises (workout_id, exercise_id, reps, sets, sort_order)
values
  ('11111111-1111-1111-1111-111111111103'::uuid, '22222222-2222-2222-2222-222222222203'::uuid, 12, 4, 1),
  ('11111111-1111-1111-1111-111111111103'::uuid, '22222222-2222-2222-2222-222222222204'::uuid, 10, 3, 2),
  ('11111111-1111-1111-1111-111111111103'::uuid, '22222222-2222-2222-2222-222222222207'::uuid, 15, 3, 3),
  ('11111111-1111-1111-1111-111111111103'::uuid, '22222222-2222-2222-2222-222222222213'::uuid, 45, 3, 4),
  ('11111111-1111-1111-1111-111111111104'::uuid, '22222222-2222-2222-2222-222222222205'::uuid, 40, 3, 1),
  ('11111111-1111-1111-1111-111111111104'::uuid, '22222222-2222-2222-2222-222222222209'::uuid, 10, 3, 2),
  ('11111111-1111-1111-1111-111111111104'::uuid, '22222222-2222-2222-2222-222222222210'::uuid, 30, 3, 3),
  ('11111111-1111-1111-1111-111111111104'::uuid, '22222222-2222-2222-2222-222222222212'::uuid, 20, 3, 4),
  ('11111111-1111-1111-1111-111111111105'::uuid, '22222222-2222-2222-2222-222222222201'::uuid, 12, 4, 1),
  ('11111111-1111-1111-1111-111111111105'::uuid, '22222222-2222-2222-2222-222222222202'::uuid, 10, 3, 2),
  ('11111111-1111-1111-1111-111111111105'::uuid, '22222222-2222-2222-2222-222222222214'::uuid, 12, 3, 3),
  ('11111111-1111-1111-1111-111111111106'::uuid, '22222222-2222-2222-2222-222222222206'::uuid, 8, 4, 1),
  ('11111111-1111-1111-1111-111111111106'::uuid, '22222222-2222-2222-2222-222222222208'::uuid, 30, 4, 2),
  ('11111111-1111-1111-1111-111111111106'::uuid, '22222222-2222-2222-2222-222222222203'::uuid, 15, 4, 3),
  ('11111111-1111-1111-1111-111111111107'::uuid, '22222222-2222-2222-2222-222222222205'::uuid, 30, 2, 1),
  ('11111111-1111-1111-1111-111111111107'::uuid, '22222222-2222-2222-2222-222222222211'::uuid, 12, 3, 2),
  ('11111111-1111-1111-1111-111111111107'::uuid, '22222222-2222-2222-2222-222222222207'::uuid, 15, 3, 3),
  ('11111111-1111-1111-1111-111111111108'::uuid, '22222222-2222-2222-2222-222222222203'::uuid, 15, 3, 1),
  ('11111111-1111-1111-1111-111111111108'::uuid, '22222222-2222-2222-2222-222222222204'::uuid, 10, 3, 2),
  ('11111111-1111-1111-1111-111111111108'::uuid, '22222222-2222-2222-2222-222222222207'::uuid, 15, 3, 3)
on conflict (workout_id, exercise_id) do nothing;
