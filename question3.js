function getNotesDistribution(students) {
    let result = {};

    for (let i = 0; i < students.length; i++) {
        let notes = students[i].notes;

        for (let j = 0; j < notes.length; j++) {
            let note = notes[j];

            if (note >= 1 && note <= 5) {
                if (result[note]) {
                    result[note]++;
                } else {
                    result[note] = 1;
                }
            }
        }
    }
    return result;
}
console.log(getNotesDistribution([1,2,3,4,5,1,2,3,4,5]));