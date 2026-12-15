/*
Description:

Write a function that tells you when is the next train to Brighton you can take, given the time of day and the minutes it takes you to get to the station.

There is one train every half an hour from 05:00 to 23:30.

The current time is represented by a string in the format "hh:mm". The minutes you need to arrive at the station are also represented by a string.

The result is a string that says "The next train is at hh:mm" (see examples below).

If it's too late for the last train of the day (e.g. it's 23:50 and you need 40 minutes to get to the station), the function returns "The next train is at 05:00.".

EXAMPLES

nextTrain("17:40", "30") => "The next train is at 18:30."
nextTrain("23:20", "25") => "The next train is at 05:00."
nextTrain("03:36", "95") => "The next train is at 05:30."
*/
function nextTrain(time, minutes) {
  const [hours, mins] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + mins + +minutes;
  const fistTrainMinutes = 5 * 60;
  const lastTrainMinutes = 23 * 60 + 30;
  let trainTime = Math.ceil(totalMinutes / 30) * 30;

  if (trainTime > lastTrainMinutes || totalMinutes < fistTrainMinutes) {
    trainTime = fistTrainMinutes;
  }

  const hoursToNextTrain = String(~~(trainTime / 60) % 24).padStart(2, '0');
  const minutesToNextTrain = String(trainTime % 60).padStart(2, '0');

  return totalMinutes > lastTrainMinutes
    ? 'The next train is at 05:00.'
    : `The next train is at ${hoursToNextTrain}:${minutesToNextTrain}.`;
  ////////////////////////////////////////////!SECTION
  //   let next =
  //     Math.ceil((Date.parse(`1 1 70 ${time}`) + minutes * 6e4) / 18e5) * 18e5;

  //   return `The next train is at ${new Date(next < 18e6 || next > 846e5 ? 18e6 : next).toTimeString().slice(0, 5)}.`;
}

console.log(nextTrain('09:35', '10')); //"The next train is at 10:00."
console.log(nextTrain('17:40', '30')); //"The next train is at 18:30."
console.log(nextTrain('4:15', '60')); //"The next train is at 05:30."
