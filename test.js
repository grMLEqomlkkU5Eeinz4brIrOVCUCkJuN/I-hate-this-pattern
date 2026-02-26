const johnScore = 19;
const annaScore = 70;

const getGrade = (score) => {
	switch (true) {
		case score >= 90:
			return "A"
		case score >= 80:
			return "B"
		case score >= 70:
			return "C"
		case score >= 60:
			return "D"
		default:
			return "F";
	}
}

console.log(getGrade(johnScore));
console.log(getGrade(annaScore));

// switch true anti-pattern
