var scores = [45, 67, 89, 34, 90, 76, 54, 61];
var totalscore = 0;
var pass = 0; 
var fail = 0;
var highestscore =[0];
var lowestscore = scores[0];
for (var i = 0; i < scores.length; i++) {
    totalscore += scores[i];
    if (scores[i] >= 50) {
        pass++;
    } else {
        fail++;
    }
    if (scores[i] > highestscore[0]) {
        highestscore[0] = scores[i];
    }
    if (scores[i] < lowestscore) {
        lowestscore = scores[i];
    }
}
var average = Math.round(totalscore / scores.length);
console.log("Total Players= " + scores.length);
console.log("Total Score= " + totalscore);
console.log("Average Score= " + average);
console.log("Pass= " + pass);
console.log("Fail= " + fail);
console.log("Highest Score= " + highestscore);
console.log("Lowest Score= " + lowestscore);