import WorkoutTracker from "./WorkoutTracker.js";
const workoutApp=document.getElementById("workoutApp");
const wt=new WorkoutTracker(workoutApp);
window.wt=wt;