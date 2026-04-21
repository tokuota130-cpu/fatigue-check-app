import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function FatigueCheckApp() {
  const questions = [
    "最近、十分に睡眠を取れていないと感じますか？",
    "朝起きたときから体が重いですか？",
    "日中、集中力が続かないことが多いですか？",
    "肩・首・腰などに慢性的な違和感がありますか？",
    "スマホやPCを長時間見続けることが多いですか？",
    "最近、ため息をつく回数が増えましたか？",
    "休みの日でも疲れが抜けない感じがありますか？",
    "食事が適当になりがちですか？",
    "『何もしたくない』と感じることがありますか？",
    "気づくと夜更かししていることが多いですか？"
  ];

  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [result, setResult] = useState(null);

  const handleAnswer = (index, value) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
  };

  const diagnose = () => {
    const yesCount = answers.filter(a => a === true).length;
    const percentage = Math.round((yesCount / questions.length) * 100);
    setResult(percentage);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 flex justify-center">
      <Card className="max-w-xl w-full shadow-lg rounded-2xl">
        <CardContent className="p-6 space-y-6">
          <h1 className="text-2xl font-bold text-center">疲労度チェック</h1>
          <p className="text-sm text-center text-slate-600">当てはまるものに Yes / No で答えてください</p>

          {questions.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="space-y-2"
            >
              <p className="font-medium">Q{i + 1}. {q}</p>
              <div className="flex gap-2">
                <Button
                  variant={answers[i] === true ? "default" : "outline"}
                  onClick={() => handleAnswer(i, true)}
                >Yes</Button>
                <Button
                  variant={answers[i] === false ? "default" : "outline"}
                  onClick={() => handleAnswer(i, false)}
                >No</Button>
              </div>
            </motion.div>
          ))}

          <Button
            className="w-full"
            onClick={diagnose}
            disabled={answers.includes(null)}
          >
            診断する
          </Button>

          {result !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-2"
            >
              <p className="text-lg font-semibold">あなたの疲労度</p>
              <p className="text-3xl font-bold">{result}%</p>
              <p className="text-sm text-slate-600">
                {result < 30 && "比較的元気そうです。今のペースを大切に。"}
                {result >= 30 && result < 60 && "少し疲れが溜まっているかもしれません。休息を意識しましょう。"}
                {result >= 60 && "かなり疲労が溜まっていそうです。無理せずしっかり休みましょう。"}
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
