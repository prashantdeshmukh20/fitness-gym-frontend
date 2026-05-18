import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>Your Ultimate Fitness Destination in Bhilai</h1>
        <p>
          Located in the heart of Nehru Nagar, Fitness Gym has been transforming lives since 2017. 
          Spread across 4000+ sq ft, we provide a premium, results-driven environment with world-class equipment, certified trainers, and personalized fitness solutions for all age groups.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>Our Core Services & Facilities</h1>
        <p>
          Advanced Strength Training Zone Equipped with imported Life Fitness and Hammer Strength machines. 
          Dedicated sections for Chest, Back, Shoulders, Arms, and Legs. 2000kg+ of free weights, Olympic barbells, and dumbbells ranging from 2.5kg to 50kg. Separate squat rack and deadlift platform for serious powerlifters and bodybuilders.
        </p>
        <div className="bootcamps">
          <div>
            <h4>Cardio & Weight Loss Section</h4>
            <p>
              25+ state-of-the-art cardio machines including Treadmills, Cross Trainers, Spin Bikes, Stair Masters, and Rowing Machines. All machines feature digital screens and heart rate sensors. Our trainers design HIIT circuits specifically for fat loss and stamina building in a fully air-conditioned hall.
            </p>
          </div>
          <div>
            <h4>Certified Personal Training</h4>
            <p>
               Get 1-on-1 coaching from ACE/ISSA certified trainers. Your program includes: Complete body composition analysis, customized workout splits, personalized diet plans, weekly progress tracking, form correction, and injury prevention. Whether your goal is fat loss, muscle gain, or competition prep, we guarantee visible results in 90 days.
            </p>
          </div>
          <div>
            <h4> Group Fitness Classes</h4>
            <p>
               Zumba: High-energy dance workouts at 7 AM & 7 PM daily.  
               HIIT: 45-minute fat-burning sessions every Tue-Thu-Sat.  
               Power Yoga: For flexibility and mental wellness, Mon-Wed-Fri mornings.  
               Ladies Special Batch: Exclusively for women with female trainers at 11 AM.
            </p>
          </div>
          <div>
            <h4>Nutrition & Diet Counseling</h4>
            <p>
               Our in-house nutritionist creates practical, sustainable Indian diet plans based on your body type and goals. No crash diets or expensive supplements required. 
              We provide exact macros, meal timing guidance, and daily WhatsApp follow-ups to keep you on track.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
