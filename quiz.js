(function () {
    const lessonPath = new URLSearchParams(window.location.search).get("lesson");
    const lesson = window.CosmoVerseQuizzes && window.CosmoVerseQuizzes[lessonPath];
    const form = document.getElementById("quiz-form");
    const title = document.getElementById("quiz-title");
    const intro = document.getElementById("quiz-intro");
    const result = document.getElementById("quiz-result");
    const submitButton = document.getElementById("submit-quiz");
    const retryButton = document.getElementById("retry-quiz");
    const backLink = document.getElementById("back-link");
    const lessonBadge = (window.CosmoVerseLessonBadges || []).find(function (badge) {
        return badge.path === lessonPath;
    });
    const missionIds = (window.CosmoVerseLessonBadges || [])
        .map(function (badge) { return badge.missionId; })
        .filter(Boolean);
    const missionMilestones = [
        { id: "rookie", name: "Rookie Explorer", threshold: 1 },
        { id: "cartographer", name: "Cosmic Cartographer", threshold: 3 },
        { id: "pathfinder", name: "Galactic Pathfinder", threshold: 6 },
        { id: "deep-space-scout", name: "Deep Space Scout", threshold: 10 },
        { id: "surveyor", name: "Universe Surveyor", threshold: missionIds.length }
    ];

    if (!lesson) {
        const message = document.createElement("p");
        message.className = "error-message";
        message.textContent = "This lesson quiz could not be found. Return to the guided course and open the quiz from a lesson page.";
        form.replaceWith(message);
        submitButton.hidden = true;
        intro.textContent = "Choose a lesson to get started.";
        return;
    }

    function awardMissionBadge(missionId) {
        let data;
        try {
            const saved = window.localStorage.getItem("cosmoverse.cosmicPassport.v1");
            data = saved ? JSON.parse(saved) : { completed: [] };
            if (!data || !Array.isArray(data.completed)) {
                throw new TypeError("Saved passport data has an unexpected format.");
            }
            if (data.seenMissionBadges !== undefined && !Array.isArray(data.seenMissionBadges)) {
                throw new TypeError("Saved mission badge data has an unexpected format.");
            }
        } catch (error) {
            console.error("Could not read the Cosmic Passport before awarding a mission badge.", error);
            return { error: "Mission badge progress could not be read from this browser." };
        }

        const completedMissions = new Set(
            data.completed.filter(function (id) {
                return typeof id === "string" && missionIds.indexOf(id) !== -1;
            })
        );
        const wasCompleted = completedMissions.has(missionId);
        const seenMissionBadges = new Set(
            (data.seenMissionBadges || []).filter(function (id) {
                return typeof id === "string" && missionIds.indexOf(id) !== -1;
            })
        );
        if (wasCompleted && seenMissionBadges.has(missionId)) {
            return { alreadyEarned: true, milestones: [] };
        }

        const previousCount = completedMissions.size;
        completedMissions.add(missionId);
        seenMissionBadges.add(missionId);
        const completed = new Set(data.completed);
        completed.add(missionId);
        const milestones = wasCompleted ? [] : missionMilestones.filter(function (milestone) {
            return previousCount < milestone.threshold && completedMissions.size >= milestone.threshold;
        });

        try {
            window.localStorage.setItem(
                "cosmoverse.cosmicPassport.v1",
                JSON.stringify({
                    completed: Array.from(completed),
                    seenMissionBadges: Array.from(seenMissionBadges)
                })
            );
            const badgeIds = [missionId].concat(milestones.map(function (badge) {
                return badge.id;
            }));
            window.dispatchEvent(new CustomEvent("cosmoverse:badge-earned", {
                detail: { badgeIds: badgeIds }
            }));
        } catch (error) {
            console.error("Could not save the earned mission badge to the Cosmic Passport.", error);
            return { error: "Mission badge progress could not be saved in this browser." };
        }

        let notificationError = false;
        try {
            window.localStorage.setItem(
                "cosmoverse.cosmicPassport.latestBadge.v1",
                JSON.stringify({
                    badgeIds: [missionId].concat(milestones.map(function (badge) {
                        return badge.id;
                    })),
                    timestamp: Date.now()
                })
            );
        } catch (error) {
            console.error("Could not notify other CosmoVerse pages about the earned mission badge.", error);
            notificationError = true;
        }

        return {
            alreadyEarned: false,
            milestones: milestones,
            notificationError: notificationError
        };
    }

    const facts = window.CosmoVerseQuizFacts && window.CosmoVerseQuizFacts[lessonPath] || [];
    const factQuestions = facts.map(function (fact, factIndex) {
        const choices = [fact[1]];
        const distractors = facts.map(function (item) {
            return item[1];
        }).filter(function (answer, index, answers) {
            return answer !== fact[1] && answers.indexOf(answer) === index;
        });

        for (let offset = 0; offset < distractors.length && choices.length < 3; offset += 1) {
            const distractor = distractors[(factIndex + offset) % distractors.length];
            if (choices.indexOf(distractor) === -1) choices.push(distractor);
        }

        return {
            question: fact[0],
            choices: choices,
            answer: 0,
            explanation: lesson.title + ": " + fact[1]
        };
    });
    const mediumFactCount = Math.ceil(factQuestions.length * 3 / 4);
    const questions = lesson.questions.concat(factQuestions.slice(0, mediumFactCount));
    const factAnswers = facts.map(function (fact) {
        return fact[1];
    }).filter(function (answer, index, answers) {
        return answers.indexOf(answer) === index;
    });
    const lessonChoices = lesson.questions.reduce(function (choices, question) {
        return choices.concat(question.choices);
    }, []).filter(function (choice, index, choices) {
        return choices.indexOf(choice) === index;
    });

    const getRelativeNumericOptions = function (answer) {
        const match = answer.match(/(\d[\d,]*(?:\.\d+)?)\s*(.*)$/);
        if (!match) return [];

        const numberText = match[1];
        const suffix = match[2].trim();
        if (/^[⁻⁺]/.test(suffix)) return [];
        const prefix = answer.slice(0, answer.indexOf(numberText));
        const numericValue = Number(numberText.replace(/,/g, ""));
        if (!Number.isFinite(numericValue)) return [];

        let step;
        if (/\./.test(numberText)) {
            step = numericValue < 10 ? 0.1 : Math.max(0.1, Math.round(numericValue * 0.001 * 10) / 10);
        } else if (/year/i.test(suffix)) {
            step = numericValue >= 100 ? 5 : 1;
        } else if (/day|hour|minute|second/i.test(suffix)) {
            step = numericValue >= 100 ? Math.max(1, Math.round(numericValue * 0.1)) : 1;
        } else if (/degree|celsius|kelvin|%|°|k/i.test(suffix)) {
            step = numericValue >= 1000 ? 500 : numericValue >= 100 ? 10 : 1;
        } else if (numericValue >= 100000) {
            step = Math.max(100, Math.round(numericValue * 0.05));
        } else if (numericValue >= 100) {
            step = Math.max(5, Math.round(numericValue * 0.05));
        } else {
            step = 1;
        }

        const formatNumber = function (value) {
            const decimals = /\./.test(numberText) ? (numberText.split(".")[1] || "").length : 0;
            const formatted = value.toFixed(decimals);
            if (numericValue >= 1000 && !decimals) return Number(formatted).toLocaleString("en-US");
            return formatted;
        };

        const offsets = [-2 * step, -step, step, 2 * step];
        return offsets
            .map(function (offset) {
                const value = numericValue + offset;
                if (value < 0) return null;
                return prefix + formatNumber(value) + (suffix ? " " + suffix : "");
            })
            .filter(function (option, index, options) {
                return option && options.indexOf(option) === index;
            });
    };

    questions.forEach(function (question) {
        const correctAnswer = question.choices[question.answer];
        const classifyAnswer = function (answer) {
            if (/^(?:about\s+)?(?:[\d,]+(?:\.\d+)?)\b/i.test(answer) ||
                /\b(?:year|years|day|days|hour|hours|minute|minutes|second|seconds|metre|metres|kilometre|kilometres|light-years?|celsius|kelvin|million|billion|thousand|hundreds?|twelve|ten|seventeen)\b/i.test(answer) ||
                /(?:\d)\s*%/.test(answer)) {
                return "numeric";
            }
            return "text";
        };
        const answerType = classifyAnswer(correctAnswer);
        const classifyQuestion = function () {
            const questionText = question.question.toLowerCase();
            if (/^who\b|discover|astronomer|scientist/.test(questionText)) return "person";
            if (/^where\b|located|region|belt|orbit in|planet in/.test(questionText)) return "place";
            if (/^which\b|^what is|name of|what are/.test(questionText)) return "entity";
            return "text";
        };
        const questionType = answerType === "numeric" ? "numeric" : classifyQuestion();
        const stopWords = new Set([
            "a", "an", "and", "at", "by", "for", "from", "how", "in", "is",
            "it", "its", "of", "or", "the", "to", "what", "which", "while", "why"
        ]);
        const wordsFor = function (text) {
            return new Set(text.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, " ")
                .split(/\s+/)
                .filter(function (word) {
                    return word.length > 2 && !stopWords.has(word);
                }));
        };
        const correctWords = wordsFor(correctAnswer);
        const candidateAnswers = factAnswers.concat(lessonChoices).filter(function (candidate) {
            return candidate !== correctAnswer &&
                classifyAnswer(candidate) === answerType &&
                question.choices.indexOf(candidate) === -1;
        }).filter(function (candidate, index, candidates) {
            return candidates.indexOf(candidate) === index;
        });
        if (answerType === "numeric") {
            const relativeAnswers = getRelativeNumericOptions(correctAnswer);
            relativeAnswers.forEach(function (candidate) {
                if (candidateAnswers.indexOf(candidate) === -1) {
                    candidateAnswers.push(candidate);
                }
            });
        }

        candidateAnswers.sort(function (left, right) {
            const leftNumberMatch = left.match(/(\d[\d,]*(?:\.\d+)?)/);
            const rightNumberMatch = right.match(/(\d[\d,]*(?:\.\d+)?)/);
            const correctNumberMatch = correctAnswer.match(/(\d[\d,]*(?:\.\d+)?)/);
            if (leftNumberMatch && rightNumberMatch && correctNumberMatch) {
                const correctNumber = Number(correctNumberMatch[1].replace(/,/g, ""));
                const leftNumber = Number(leftNumberMatch[1].replace(/,/g, ""));
                const rightNumber = Number(rightNumberMatch[1].replace(/,/g, ""));
                const numericDifference = Math.abs(leftNumber - correctNumber) - Math.abs(rightNumber - correctNumber);
                if (numericDifference !== 0) return numericDifference;
            }
            const leftWords = wordsFor(left);
            const rightWords = wordsFor(right);
            const overlap = function (candidateWords) {
                let matches = 0;
                candidateWords.forEach(function (word) {
                    if (correctWords.has(word)) matches += 1;
                });
                return matches;
            };
            const scoreDifference = overlap(rightWords) - overlap(leftWords);
            if (scoreDifference !== 0) return scoreDifference;
            return right.length - left.length;
        });

        const filteredDistractors = candidateAnswers.filter(function (candidate) {
            if (answerType === "numeric") return classifyAnswer(candidate) === "numeric";
            if (questionType === "person") {
                return /^[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+$/.test(candidate);
            }
            if (questionType === "place") {
                return /\b(?:belt|region|orbit|Earth|Mars|Sun|Moon|Neptune|Jupiter|Venus|Mercury)\b/i.test(candidate);
            }
            if (questionType === "entity") {
                return !/\b(?:belt|region|crater|billion|million|years?|hours?|minutes?|days?|kilometres?)\b/i.test(candidate);
            }
            return true;
        });

        if (answerType !== "numeric" && filteredDistractors.length < 3) {
            const categoryFallbacks = questionType === "person"
                ? ["Galileo Galilei", "Johannes Kepler", "Edwin Hubble"]
                : questionType === "place"
                    ? ["The asteroid belt", "The Kuiper Belt", "Inside Earth's orbit"]
                    : [];
            categoryFallbacks.forEach(function (fallback) {
                if (fallback !== correctAnswer && filteredDistractors.indexOf(fallback) === -1) {
                    filteredDistractors.push(fallback);
                }
            });
        }

        question.choices = [correctAnswer].concat(filteredDistractors.slice(0, 3));
        question.answer = 0;
    });

    const badgeScoreTarget = Math.ceil(questions.length * 0.7);

    if (lessonBadge && lessonBadge.missionId) {
        title.textContent = "Attempt and acquire to get a badge";
        intro.textContent = lesson.title + " quiz — Hard difficulty: choose from four options and score at least " +
            badgeScoreTarget + " out of " + questions.length +
            " to earn its mission badge.";
    } else {
        title.textContent = lesson.title + " Quiz";
        intro.textContent = "Hard difficulty: choose one answer from four options, then check your results.";
    }
    backLink.href = "" + lessonPath;
    backLink.textContent = "← Back to " + lesson.title;

    questions.forEach(function (question, questionIndex) {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "question";

        const legend = document.createElement("legend");
        legend.textContent = (questionIndex + 1) + ". " + question.question;
        fieldset.appendChild(legend);

        const choiceOrder = question.choices.map(function (_, choiceIndex) {
            return choiceIndex;
        });
        for (let i = choiceOrder.length - 1; i > 0; i -= 1) {
            const swapIndex = Math.floor(Math.random() * (i + 1));
            const currentIndex = choiceOrder[i];
            choiceOrder[i] = choiceOrder[swapIndex];
            choiceOrder[swapIndex] = currentIndex;
        }

        choiceOrder.forEach(function (choiceIndex) {
            const label = document.createElement("label");
            label.className = "answer-option";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = "question-" + questionIndex;
            input.value = String(choiceIndex);
            input.required = true;

            const text = document.createElement("span");
            text.textContent = question.choices[choiceIndex];
            label.append(input, text);
            fieldset.appendChild(label);
        });

        const feedback = document.createElement("p");
        feedback.className = "question-feedback";
        feedback.hidden = true;
        fieldset.appendChild(feedback);
        form.appendChild(fieldset);
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        let score = 0;
        questions.forEach(function (question, questionIndex) {
            const selected = form.querySelector('input[name="question-' + questionIndex + '"]:checked');
            const isCorrect = Number(selected.value) === question.answer;
            const fieldset = form.querySelectorAll(".question")[questionIndex];
            const feedback = fieldset.querySelector(".question-feedback");

            if (isCorrect) score += 1;
            feedback.textContent = (isCorrect ? "Correct. " : "Not quite. ") + question.explanation;
            feedback.classList.toggle("is-correct", isCorrect);
            feedback.classList.toggle("is-incorrect", !isCorrect);
            feedback.hidden = false;
        });

        let badgeMessage = "";
        let lessonBadgeEarned = false;
        let missionBadgeEarned = false;
        if (lessonBadge) {
            try {
                const saved = window.localStorage.getItem("cosmoverse.cosmicPassport.lessonBadges.v1");
                const earnedBadges = saved ? JSON.parse(saved) : [];
                if (!Array.isArray(earnedBadges)) {
                    throw new TypeError("Saved lesson badges have an unexpected format.");
                }
                const newlyEarned = earnedBadges.indexOf(lessonPath) === -1;
                if (newlyEarned) {
                    earnedBadges.push(lessonPath);
                    window.localStorage.setItem(
                        "cosmoverse.cosmicPassport.lessonBadges.v1",
                        JSON.stringify(earnedBadges)
                    );
                    lessonBadgeEarned = true;
                    badgeMessage = " " + lessonBadge.icon + " Badge earned: " + lessonBadge.name + "!";
                } else {
                    badgeMessage = " Your " + lessonBadge.name + " badge is already in your Cosmic Passport.";
                }

            } catch (error) {
                console.error("Could not save the lesson badge to the Cosmic Passport.", error);
                badgeMessage = " Your badge could not be saved in this browser.";
            }
        }

        if (lessonBadge && lessonBadge.missionId) {
            if (score >= badgeScoreTarget) {
                const missionResult = awardMissionBadge(lessonBadge.missionId);
                if (missionResult.error) {
                    badgeMessage += " " + missionResult.error;
                } else if (missionResult.alreadyEarned) {
                    badgeMessage += " Mission badge already earned.";
                } else {
                    missionBadgeEarned = true;
                    badgeMessage += " Mission badge earned!";
                    if (missionResult.milestones.length) {
                        badgeMessage += " Explorer milestone unlocked: " +
                            missionResult.milestones.map(function (badge) {
                                return badge.name;
                            }).join(", ") + ".";
                    }
                    if (missionResult.notificationError) {
                        badgeMessage += " The badge was saved, but other open pages could not be notified.";
                    }
                }
            } else {
                badgeMessage += " Score at least " + badgeScoreTarget + " out of " + questions.length +
                    " to earn the mission badge.";
            }
        }

        if (lessonBadgeEarned && !missionBadgeEarned) {
            window.dispatchEvent(new CustomEvent("cosmoverse:badge-earned", {
                detail: {
                    badges: [{ name: lessonBadge.name, icon: lessonBadge.icon }]
                }
            }));
        }

        result.textContent = "You scored " + score + " out of " + questions.length + "." + badgeMessage;
        submitButton.disabled = true;
        retryButton.hidden = false;
        form.querySelectorAll("input").forEach(function (input) {
            input.disabled = true;
        });
    });

    retryButton.addEventListener("click", function () {
        form.reset();
        form.querySelectorAll("input").forEach(function (input) {
            input.disabled = false;
        });
        form.querySelectorAll(".question-feedback").forEach(function (feedback) {
            feedback.hidden = true;
            feedback.classList.remove("is-correct", "is-incorrect");
        });
        result.textContent = "";
        submitButton.disabled = false;
        retryButton.hidden = true;
    });
})();
