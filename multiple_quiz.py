
from Question import Question

question_prompt = [
    "What color are apples?\n\n(a) Red/Green\n(b) Purple\n(c) Orange\n\n",
    "What color are bananas?\n\n(a) Teal\n(b) Magenta\n(c) Yellow\n\n",
    "What color are strawberries?\n\n(a) Yellow\n(b) Red\n(c) Blue\n\n",
    "What year did Nigeria gain independence?\n\n(a) 1980\n(b) 1240\n(c) 1960\n\n",
    "What year did South Africa host the FIFA World Cup?\n\n(a) 2006\n(b) 1994\n(c) 2010\n(d) 2002\n\n",
    "Which of these options is the capital of Nigeria?\n\n(a) Ogun State\n(b) Rivers State\n(c) Lagos State\n(d) Abuja (FCT)\n\n",
    "Who was the main actor in the blockbuster movie The Matrix Resurrections?\n\n(a) Tobey Maguire\n(b) Ramsey Nouah\n(c) Johnny Depp\n(d) Keanu Reeves\n\n",
    "When did The Mummy movie come out?\n\n(a) 4 May 1999\n(b) 10 March 2001\n(c) 4 August 1992\n(d) 7 April 2005\n\n",
    "What continent is Panama located in?\n\n(a) Asia\n(b) Europe\n(c) Africa\n(d) South America\n\n",
    "How many years make 1 decade?\n\n(a) 2 years\n(b) 6 years\n(c) 14 years\n(d) 10 years\n\n",
    "How many years make 1 century?\n\n(a) 4 years\n(b) 20 years\n(c) 68 years\n(d) 100 years\n\n",
]

questions = [
    Question(question_prompt[0], "a"),
    Question(question_prompt[1], "c"),
    Question(question_prompt[2], "b"),
    Question(question_prompt[3], "c"),
    Question(question_prompt[4], "c"),
    Question(question_prompt[5], "d"),
    Question(question_prompt[6], "d"),
    Question(question_prompt[7], "a"),
    Question(question_prompt[8], "d"),
    Question(question_prompt[9], "d"),
    Question(question_prompt[10], "d"),
]


def run_test(question_list):
    score = 0
    for question in question_list:
        answer = input(question.prompt).strip().lower()
        if answer == question.answer.strip().lower():
            score += 1
    print(f"You got {score}/{len(question_list)} correct")


if __name__ == "__main__":
    run_test(questions)