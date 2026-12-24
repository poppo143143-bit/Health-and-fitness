/* ---------- EXERCISES: name | pose | sets | equipment | steps | tip | athlete use ---------- */
const CHAPTERS_EX = [
["Warm-up","🔥","#e8590c",[
["March in place","walk","2 minutes","None","March tall;Swing your arms;Lift knees higher each 30 seconds","Start every session gently.","Raises body heat before practice."],
["Arm circles","circles","30 seconds each way","None","Stretch arms to the sides;Circle forward, small to big;Circle backward","Keep shoulders down.","Good for throwers and swimmers."],
["Leg swings","lunge","10 each leg","Wall","Hold a wall;Swing one leg forward and back;Then side to side","Stay in a comfortable range.","Prepares hips for running and kicking."]]],
["Chest","💪","#c92a2a",[
["Wall push-up","wall","3 sets of 10","Wall","Put hands on the wall;Bend elbows to bring chest close;Push back","Good first push exercise.","Easy activation before games."],
["Push-up","plank","3 sets of 8 to 15","None","Hands a little wider than shoulders;Keep a straight body;Lower chest, then push up","Too hard? Use your knees.","Builds pushing strength for contact sports."],
["Dumbbell bench press","bench","3 sets of 8 to 12","Bench, dumbbells","Lie with feet flat;Press the weights over your chest;Lower slowly","Use a spotter when heavy.","Upper body power."]]],
["Back","🏋️","#5f3dc4",[
["Superman","superman","3 sets of 10","Mat","Lie face down;Lift arms and legs a little;Hold 2 seconds and lower","Look at the floor.","Supports posture."],
["Dumbbell row","hinge","3 sets of 10 each arm","Dumbbell, bench","Support one hand and knee on a bench;Pull the weight to your hip;Lower slowly","Keep your back flat.","Balances all the pushing."],
["Lat pulldown","pull","3 sets of 8 to 12","Cable machine","Hold the bar wide;Pull to your upper chest;Return with control","Do not swing.","Helps climbing and swimming."],
["Deadlift","hinge","3 sets of 5","Barbell","Feet under the bar;Flat back, hips back;Stand by pushing the floor","Learn with a coach and light weight.","Whole body strength."]]],
["Shoulders and arms","🦾","#0b7285",[
["Overhead press","press","3 sets of 8","Dumbbells","Hold weights at shoulders;Press up;Lower slowly","Do not arch your back.","Overhead strength for volleyball and basketball."],
["Biceps curl","curl","3 sets of 12","Dumbbells","Elbows by your sides;Curl up;Lower slowly","No swinging.","Grip and pulling support."],
["Chair dip","dip","3 sets of 8","Sturdy chair","Hands beside hips on the chair;Move hips off;Bend elbows and push up","The chair must not slide.","Triceps for pushing."]]],
["Core","🎯","#e67700",[
["Plank","plank","3 x 20 to 40 seconds","Mat","Forearms and toes;Straight body;Breathe","Do not let hips drop.","Transfers force in every sport."],
["Side plank","plank","3 x 20 seconds each side","Mat","Lie on your side on one forearm;Lift your hips;Hold","Knees down to make it easier.","Helps cutting and turning."],
["Crunch","crunch","3 sets of 12","Mat","Knees bent;Lift shoulders a little;Lower slowly","Do not pull your neck.","Trunk strength."],
["Dead bug","crunch","3 sets of 8 each side","Mat","Lie on your back, arms up;Lower opposite arm and leg;Return and switch","Keep lower back on the floor.","Control while limbs move."]]],
["Legs and glutes","🦵","#2b8a3e",[
["Squat","squat","3 sets of 10","None","Feet shoulder width;Sit back and down;Stand up","Heels stay on the floor.","Base for jumping and sprinting."],
["Lunge","lunge","3 sets of 8 each leg","None","Step forward;Bend both knees;Push back","Hold a wall if needed.","Single leg strength."],
["Glute bridge","bridge","3 sets of 12","Mat","Lie with knees bent;Lift hips;Squeeze and lower","Do not over-arch.","Helps sprint drive."],
["Calf raise","stand","3 sets of 15","Step","Stand on the balls of your feet;Rise high;Lower slowly","Hold support.","Ankle strength."],
["Goblet squat","squat","3 sets of 10","Kettlebell","Hold the weight at your chest;Squat;Stand tall","Elbows point down.","Teaches good squat form."]]],
["Power and speed","⚡","#d6336c",[
["Squat jump","jump","3 sets of 5","None","Quarter squat;Jump up;Land softly","Only after you squat well.","Jump power."],
["Skater hop","lunge","3 sets of 8 each side","None","Hop sideways to one leg;Hold the landing;Hop back","Land quietly.","Side to side speed."],
["Short sprints","run","6 x 20 metres","Open space","Warm up fully;Sprint;Walk back and rest","Build speed gradually.","Acceleration."]]],
["Cardio","❤️","#e03131",[
["Walking","walk","20 to 30 minutes","Good shoes","Start slow;Walk faster when ready;Cool down","You can talk but not sing at moderate effort.","Active recovery."],
["Jumping jacks","jump","3 sets of 20","None","Feet together;Jump wide and raise arms;Jump back","Step side to side if knees hurt.","Quick conditioning."],
["Jump rope","jump","5 x 1 minute","Rope","Turn with your wrists;Small hops;Rest 30 seconds","Use a flat surface.","Footwork for boxing and court games."],
["Stationary bike","bike","20 minutes","Bike","Set the seat at hip height;Pedal easy 5 minutes;Ride steady","Knees slightly bent at the bottom.","Fitness with less impact."]]],
["Cool-down and stretch","🧘","#1864ab",[
["Hamstring stretch","hinge","2 x 30 seconds","None","Heel forward;Hinge at hips;Hold and breathe","No bouncing.","After running."],
["Quad stretch","stand","2 x 30 seconds each","Wall","Hold your ankle behind you;Knees together;Hold","Use the wall.","After leg day."],
["Chest stretch","circles","2 x 30 seconds","Doorway","Forearm on the door frame;Turn your body away;Hold","Gentle pull only.","Opens shoulders."]]]
];

const EQUIPMENT=[
["Free weights","#495057",[["Dumbbell","A short weight held in one hand."],["Barbell","A long bar loaded with plates."],["Weight plates","Discs added to a bar."],["Kettlebell","A ball-shaped weight with a handle."],["EZ curl bar","A bent bar that is easier on wrists."],["Medicine ball","A weighted ball for throws and core work."]]],
["Machines","#1864ab",[["Smith machine","A bar that moves on fixed rails."],["Cable machine","Adjustable pulleys for many movements."],["Lat pulldown","Trains the back by pulling a bar down."],["Leg press","Push a platform with your feet."],["Leg extension","Trains the front of the thigh."],["Leg curl","Trains the back of the thigh."],["Chest press","A guided pushing machine."]]],
["Cardio machines","#c92a2a",[["Treadmill","Walk or run indoors."],["Stationary bike","Low impact cycling."],["Rowing machine","Works legs, back and arms."],["Elliptical","Smooth, low impact stride."],["Stair climber","Climbing steps without a building."]]],
["Benches, racks and accessories","#2b8a3e",[["Squat rack","Holds the bar safely. Set the safety pins."],["Flat and incline bench","Support for presses and rows."],["Pull-up bar","For hanging and pulling."],["Resistance bands","Light, portable resistance."],["Foam roller","For easy self-massage."],["Plyo box","A sturdy box for step-ups and jumps."],["Jump rope","Cheap cardio and footwork."],["Exercise mat","Comfort for floor work."]]]
];

/* vitamins and minerals: name | job | foods | athlete note */
const VITAMINS=[
["Vitamin A","Eyes, skin and immunity","Carrots, kamote, kalabasa, spinach","Get it from colorful vegetables."],
["B vitamins","Turn food into energy","Whole grains, eggs, meat, beans, milk","Athletes who eat very little may fall short."],
["Vitamin B12","Blood and nerves","Fish, meat, eggs, milk","Vegans need a fortified food or supplement."],
["Vitamin C","Healing and helps iron absorb","Guava, calamansi, papaya, peppers","Pair with beans and greens."],
["Vitamin D","Bones and muscles","Fatty fish, fortified milk, sunlight","Indoor athletes can be low. A blood test shows it."],
["Vitamin E","Protects cells","Nuts, seeds, plant oils","High-dose pills are not needed."],
["Vitamin K","Blood clotting and bones","Malunggay, kangkong, leafy greens","Tell your doctor if you take blood thinners."],
["Iron","Carries oxygen","Lean meat, seafood, monggo, greens","Low iron causes tiredness. Test before taking pills."],
["Calcium","Bones and muscle action","Milk, yogurt, sardines with bones","Very important for teen athletes."],
["Magnesium","Muscles and nerves","Nuts, seeds, beans, bananas","Food first."],
["Zinc","Immunity and repair","Meat, seafood, nuts","Too much can cause problems."],
["Sodium and potassium","Fluid balance","Soups, fruits, kamote, banana","Replace sodium after heavy sweating."]
];

const SUPPLEMENTS=[
["Protein powder","Handy when food is not enough. It is food, not magic."],
["Creatine","One of the better studied, for short hard efforts. Not for kidney disease without a doctor."],
["Caffeine","Can help performance. Too much causes shaking, poor sleep and heart problems."],
["Sports drinks","Useful in long or very sweaty sessions."],
["Fat burners and boosters","Avoid. They may hide risky or banned ingredients."]
];

/* dishes: emoji | name | type | minutes | why | ingredients | steps */
const DISHES=[
["🐟","Salmon rice bowl","Premium","30","Protein, healthy fats, vitamin D","150 g salmon;1 cup cooked brown rice;1/2 avocado;cucumber;1 tsp sesame seeds;calamansi","Season the salmon lightly;Pan-cook until it flakes;Fill a bowl with rice and vegetables;Top with salmon and calamansi"],
["🥣","Overnight oats power jar","Premium","5","Slow carbs and protein","1/2 cup rolled oats;1/2 cup milk;1/2 cup Greek yogurt;1 banana;1 tbsp almonds;1 tsp honey","Mix oats, milk and yogurt;Chill overnight;Top with banana, almonds and honey"],
["🥗","Quinoa chicken salad","Premium","30","Lean protein and fiber","150 g chicken breast;1/2 cup quinoa;tomato, cucumber, lettuce;1 tbsp olive oil;lemon","Rinse and boil quinoa;Cook chicken fully and slice;Toss with vegetables, oil and lemon"],
["🥩","Lean beef and broccoli","Premium","25","Iron, zinc and protein","150 g lean beef;1 cup broccoli;garlic;1 tbsp light soy sauce;1 tsp oil;rice","Slice beef thin;Sear with garlic;Add broccoli and a little water;Season and serve with rice"],
["🍓","Berry yogurt parfait","Premium","5","Protein and vitamin C","1 cup Greek yogurt;1/2 cup berries;1/4 cup granola;1 tsp chia seeds","Layer yogurt, fruit and granola;Sprinkle chia"],
["🍗","Chicken tinola","Home","45","Protein and warm fluid","500 g chicken;ginger, garlic, onion;sayote or green papaya;malunggay;5 cups water","Sauté ginger, garlic, onion;Add chicken;Add water and simmer 25 minutes;Add sayote, then leaves;Make sure no pink is left"],
["🐠","Grilled bangus","Home","30","Protein and healthy fats","1 cleaned bangus;tomato and onion;calamansi;a little salt","Fill with tomato and onion;Wrap in leaf or foil;Grill until white and flaky"],
["🫘","Ginisang monggo","Home","45","Plant protein and iron","1 cup monggo;4 cups water;garlic, onion, tomato;1 tbsp oil;malunggay","Boil until soft;Sauté the aromatics;Simmer together;Add malunggay"],
["🎃","Ginisang kalabasa","Home","25","Vitamin A and fiber","2 cups kalabasa;1 bunch sitaw;garlic, onion, tomato;1 tbsp oil","Sauté aromatics;Add kalabasa and a little water;Add sitaw and cook"],
["🍳","Egg and kamote breakfast","Home","30","Carbs and protein","2 eggs;1 medium kamote;1 fruit","Boil the kamote;Boil eggs 10 minutes;Serve with fruit"],
["🥤","Banana recovery shake","Home","5","Carbs and protein after training","1 banana;1 cup milk;2 tbsp oats;1 tbsp peanut butter","Blend until smooth;Drink soon after making"]
];

const GLOSSARY=("Active recovery=Light movement on a rest day.|Aerobic=Longer effort that uses oxygen, like jogging.|Agility=Changing direction quickly with control.|Anaerobic=Short, very hard effort.|Atrophy=Loss of muscle size.|Balance=Keeping your body steady.|BMI=Weight compared with height.|BMR=Energy your body uses at rest.|Calorie=A unit of food energy.|Carbohydrate=Main fuel for hard exercise.|Cardio=Exercise that works heart and lungs.|Circuit=Several exercises done one after another.|Compound exercise=Uses more than one joint, like a squat.|Concentric=The muscle shortens while working.|Cool-down=Easy movement after training.|Core=Muscles of the trunk and hips.|Creatine=A compound muscles use for short bursts.|Cross-training=Training in different activities.|Dehydration=Not enough body water.|Deload=An easier week to recover.|DOMS=Muscle soreness a day or two after exercise.|Drop set=Lower the weight and keep going.|Dynamic stretch=Stretching while moving.|Eccentric=The muscle lengthens while working.|Electrolytes=Minerals like sodium and potassium.|Endurance=Ability to keep going.|Ergogenic aid=Something claimed to improve performance.|Failure=When you cannot do another good rep.|Fat=A nutrient for energy and hormones.|Fiber=Plant material that helps digestion.|Flexibility=Range of motion of muscles and joints.|Form=The correct way to move.|Glycogen=Stored carbohydrate in muscle and liver.|HIIT=Hard intervals with short rest.|Hydration=Keeping enough fluid in the body.|Hypertrophy=Growth of muscle size.|Interval=A period of work or rest.|Isolation exercise=Works mainly one joint, like a curl.|Isometric=Holding still under tension, like a plank.|Lactate=Made during hard effort and reused by the body.|Load=The weight or resistance used.|Macronutrients=Protein, carbs and fat.|Micronutrients=Vitamins and minerals.|Mobility=Controlled movement through a range.|One rep max=The most weight you can lift once.|Overtraining=Too much training and too little recovery.|Periodization=Planning training in phases.|Plyometrics=Jumping style power training.|Progressive overload=Slowly doing a bit more over time.|Protein=Builds and repairs muscle.|Range of motion=How far a joint moves.|Recovery=Time for the body to repair.|Rep=One full movement.|Resistance training=Exercise against weight or force.|RPE=How hard it feels, often 1 to 10.|Set=A group of reps.|Spotter=A person who helps you lift safely.|Static stretch=Holding a stretch still.|Strength=Ability to produce force.|Superset=Two exercises back to back.|Tempo=The speed of each rep.|VO2 max=The most oxygen your body can use in hard exercise.|Warm-up=Easy activity to prepare the body.").split("|").map(x=>x.split("="));
