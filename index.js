// assignmment
var players = ["Ali", "Ahmed", "Hamza", "Usman", "Bilal", "Ayan"];
var fitnessScores = [75, 48, 90, 66, 40, 81];
var selected = 0;
var rejected = 0;
var selectedplayers = [];
var rejectedplayers = [];
var total = 0;
var highest = fitnessScores[0];
var lowest = fitnessScores[0];
var highestPlayer = players[0];
var lowestPlayer = players[0];
for (var i = 0; i < players.length; i++) {
    console.log(players[i] + " : " + fitnessScores[i]);

if (fitnessScores[i] >= 60) {
    selected++;
    selectedplayers.push(players[i]);
} else {
    rejected++;
    rejectedplayers.push(players[i]);
}
total = total + fitnessScores[i];
if (fitnessScores[i] > highest) {
    highest = fitnessScores[i];
    highestPlayer = players[i];
}
if (fitnessScores[i] < lowest) {
    lowest = fitnessScores[i];
    lowestPlayer = players[i];
   }
}
var average = total / players.length;
average = Math.round(average);
console.log("Total Selected Players: " + selected);
console.log("Total Rejected Players: " + rejected);

console.log("selected Players: " + selectedplayers);
console.log("rejected Players: " + rejectedplayers);

console.log("Highest Fitness Score: " + highest);
console.log("Player with Highest Score: " + highestPlayer);

console.log("Lowest Fitness Score: " + lowest);
console.log("Player with Lowest Score: " + lowestPlayer);

console.log("Total Fitness Score: " + total);
console.log("Average Fitness Score: " + average);
