import videosImg from "figma:asset/5903e9b9e7f34a23584a9d7db3c5bbdee9e55195.png";
import lessonsImg from "figma:asset/c50e9077fb3b4e4d2b79cd4a65c881c8ff069c5d.png";
import textbookImg from "figma:asset/112ae4a114f1fb0152c1845a2c3c360975b9991d.png";
import glossaryImg from "figma:asset/44951382fdcf555bdb33613ecea2125748a9331a.png";
import examImg from "figma:asset/861c138673bd394107f1e54cbcd9af4cdd3bd5e8.png";
import vocabImg from "figma:asset/e60d85d33640634dd4dd18ba572dedacda4c4e52.png";
import flashcardsImg from "figma:asset/7f36e6359057c6b6c8801c748acd3ec37bc64902.png";
import questionBankImg from "figma:asset/826480da3afa31f5c51155309e0e10ed62cdfffc.png";
import predictedPaperImg from "figma:asset/23807372582323ceed03d5b14055a6bc239eb009.png";
import databookImg from "figma:asset/8a20b15308487077d754f110d2d22fceefea90dd.png";
import bootcampImg from "figma:asset/9decb4b3d0aa18462fdddfe473f39b671b22972c.png";
import cheatsheetsImg from "figma:asset/cc8aaa565ea02b617bee9a57c96f7fccf3700dac.png";

// Videos illustration
export function VideosIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={videosImg} alt="Videos" className="w-full h-full object-contain" />
    </div>
  );
}

// Question Bank illustration  
export function QuestionBankIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={questionBankImg} alt="Question Bank" className="w-full h-full object-contain" />
    </div>
  );
}

// Cheatsheets illustration
export function CheatsheetsIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={cheatsheetsImg} alt="Cheatsheets" className="w-full h-full object-contain" />
    </div>
  );
}

// Flashcards illustration
export function FlashcardsIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={flashcardsImg} alt="Flashcards" className="w-full h-full object-contain" />
    </div>
  );
}

// Databook illustration
export function DatabookIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={databookImg} alt="Databook" className="w-full h-full object-contain" />
    </div>
  );
}

// Bootcamp illustration
export function BootcampIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={bootcampImg} alt="Bootcamp" className="w-full h-full object-contain" />
    </div>
  );
}

// Glossary illustration
export function GlossaryIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={glossaryImg} alt="Glossary" className="w-full h-full object-contain" />
    </div>
  );
}

// Vocab illustration
export function VocabIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={vocabImg} alt="Vocab" className="w-full h-full object-contain" />
    </div>
  );
}

// Lessons illustration
export function LessonsIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={lessonsImg} alt="Lessons" className="w-full h-full object-contain" />
    </div>
  );
}

// Textbook illustration
export function TextbookIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={textbookImg} alt="Textbook" className="w-full h-full object-contain" />
    </div>
  );
}

// Exam illustration
export function ExamIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={examImg} alt="Exam" className="w-full h-full object-contain" />
    </div>
  );
}

// Predicted Paper illustration
export function PredictedPaperIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img src={predictedPaperImg} alt="Predicted Paper" className="w-full h-full object-contain" />
    </div>
  );
}