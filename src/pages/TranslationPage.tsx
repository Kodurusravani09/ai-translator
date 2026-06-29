import { Button, Card, Select, Typography, Tooltip, message } from "antd";
import {
  AudioOutlined,
  CopyOutlined,
  SoundOutlined,
  SwapOutlined,
  ClearOutlined,
  TranslationOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { BsKeyboard } from "react-icons/bs";
import { useState, useRef } from "react";
import Scanner from "../components/Scanner";
import Keyboard from "react-simple-keyboard";
import "react-simple-keyboard/build/css/index.css";
const { Title } = Typography;

const languages = [
  { label: "🇺🇸 English",  value: "en" },
  { label: "🇮🇳 Hindi",    value: "hi" },
  { label: "🇮🇳 Telugu",   value: "te" },
  { label: "🇫🇷 French",   value: "fr" },
  { label: "🇪🇸 Spanish",  value: "es" },
  { label: "🇸🇦 Arabic",   value: "ar" },
  { label: "🇩🇪 German",   value: "de" },
  { label: "🇯🇵 Japanese", value: "ja" },
  { label: "🇨🇳 Chinese",  value: "zh" },
];

const TranslationPage = () => {
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("hi");
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isFavourited, setIsFavourited] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyboardClick = () => {
    setShowKeyboard((prev) => !prev);
    textAreaRef.current?.focus();
  };

  /*  Handlers */
  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const clearAll = () => {
    setSourceText("");
    setTranslatedText("");
  };

  const handleCopy = () => {
    if (translatedText) {
      navigator.clipboard.writeText(translatedText);
      message.success("Copied to clipboard!");
    }
  };

  const handleSpeak = (text: string) => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleMicrophone = () => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      message.error("Speech Recognition not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognitionRef.current = recognition;
    recognition.lang = sourceLang;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSourceText((prev) => (prev ? prev + " " + transcript : transcript));
    };
    recognition.onerror = () => {
      setIsListening(false);
      message.error("Microphone error. Please try again.");
    };

    recognition.start();
  };

  const handleFavourite = () => {
    setIsFavourited((prev) => !prev);
    message.success(isFavourited ? "Removed from favourites" : "Added to favourites!");
  };

  return (
    /* Page wrapper — full screen, centered, soft gradient */
    <div
      className="min-h-screen w-full flex items-center justify-center px-6 py-10 box-border"
      style={{ background: "linear-gradient(135deg,#e8f4f8 0%,#d0eaf0 50%,#c8e6ec 100%)" }}
    >
      {/* Card — wider via maxWidth */}
      <Card
        className="w-full shadow-2xl"
        style={{ maxWidth: 1260, borderRadius: 24 }}
        styles={{ body: { padding: "44px 60px" } }}
      >
        {/* Header*/}
        <div className="flex justify-between items-start mb-10">
          <Title level={3} className="!m-0 !text-[#1e3a5f]">
            <TranslationOutlined className="mr-2" />
            Translate Text
          </Title>
          <div className="flex items-center gap-6">
            {/* Clear All*/}
            <Button
              icon={<ClearOutlined />}
              onClick={clearAll}
              className="!border-gray-300 !text-gray-600 hover:!text-gray-800 hover:!border-gray-400"
            >
              Clear All
            </Button>
            <Scanner />
          </div>
        </div>
        {/*Main grid: source | swap | target */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-10 items-start">

          {/*Source Section */}
          <div className="flex flex-col gap-5">

            {/* Language selector */}
            <div>
              <span className="block font-semibold text-sm text-gray-600 mb-2 tracking-wide">
                From (Source Language)
              </span>
              <Select
                className="w-full"
                value={sourceLang}
                options={languages}
                onChange={setSourceLang}
                size="large"
              />
            </div>
            {/* Source text box  */}
            <div>
              <span className="block font-semibold text-sm text-gray-600 mb-2 tracking-wide">
                Enter text
              </span>
              <div className="rounded-xl border border-gray-300 overflow-hidden bg-white shadow-sm">
                <textarea
                  ref={textAreaRef}
                  className="w-full min-h-[200px] p-4 text-[15px] leading-relaxed border-none outline-none resize-none bg-transparent text-gray-900 font-[inherit] box-border block"
                  value={sourceText}
                  maxLength={5000}
                  placeholder="Type or speak your text here…"
                  onChange={(e) => setSourceText(e.target.value)}
                  rows={9}
                />
                {/* Icon bar  */}
                <div className="flex items-center justify-between px-4 py-2 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <Tooltip title={isListening ? "Stop listening" : "Start voice input"}>
                      <AudioOutlined
                        className={`text-lg cursor-pointer rounded-md px-1 py-0.5 transition-colors duration-200
                          ${isListening
                            ? "text-red-500 animate-pulse"
                            : "text-gray-500 hover:text-blue-500"
                          }`}
                        onClick={handleMicrophone}
                      />
                    </Tooltip>
                    <Tooltip title="Type Text">
                      <BsKeyboard
                        className="text-4xl cursor-pointer text-gray-600 hover:text-blue-500 transition-colors duration-200 px-1 py-0.5 rounded-md"
                        onClick={handleKeyboardClick}
                      />
                    </Tooltip>
                  </div>
                  <span className="text-xs text-gray-400">
                    {sourceText.length} / 5000
                  </span>
                </div>
              </div>
              {/* Virtual Keyboard */}
              {showKeyboard && (
                <div className="mt-2 bg-white rounded-xl shadow-sm border border-gray-300 overflow-hidden">
                  <Keyboard
                    onChange={(input) => setSourceText(input)}
                    input={sourceText}
                  />
                </div>
              )}
            </div>
          </div>
          {/* Swap Button  */}
          <div className="flex items-center justify-center pt-[84px]">
            <Tooltip title="Swap languages">
              <Button
                shape="circle"
                size="large"
                icon={<SwapOutlined />}
                onClick={swapLanguages}
                className="!shadow-md !border-gray-300 hover:!border-blue-400 hover:!text-blue-500 transition-all duration-200"
              />
            </Tooltip>
          </div>
          {/*  Target Section */}
          <div className="flex flex-col gap-5">
            {/* Language selector */}
            <div>
              <span className="block font-semibold text-sm text-gray-600 mb-2 tracking-wide">
                To (Target Language)
              </span>
              <Select
                className="w-full"
                value={targetLang}
                options={languages}
                onChange={setTargetLang}
                size="large"
              />
            </div>
            {/* Translation text box */}
            <div>
              <span className="block font-semibold text-sm text-gray-600 mb-2 tracking-wide">
                Translation
              </span>

              <div
                className="rounded-xl overflow-hidden shadow-sm border border-blue-200"
                style={{ background: "hsl(180, 63%, 97%)" }}   
              >
                <textarea
                  className="w-full min-h-[200px] p-4 text-[15px] leading-relaxed border-none outline-none resize-none bg-transparent text-gray-800 font-[inherit] box-border block"
                  value={translatedText}
                  readOnly
                  placeholder="Translation will appear here…"
                  rows={9}
                />
                {/* Icon bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-blue-100/60">
                  <span className="text-xs font-medium text-blue-600">
                    {translatedText.length} chars
                  </span>

                  <div className="flex items-center gap-4">
                    <Tooltip title="Listen to translation">
                      <SoundOutlined
                        className="text-lg cursor-pointer text-gray-500 hover:text-blue-600 transition-colors duration-200"
                        onClick={() => handleSpeak(translatedText)}
                      />
                    </Tooltip>

                    <Tooltip title="Copy to clipboard">
                      <CopyOutlined
                        className="text-lg cursor-pointer text-gray-500 hover:text-blue-600 transition-colors duration-200"
                        onClick={handleCopy}
                      />
                    </Tooltip>

                    <Tooltip title={isFavourited ? "Remove from favourites" : "Add to favourites"}>
                      <HeartOutlined
                        className={`text-lg cursor-pointer transition-colors duration-200
                          ${isFavourited ? "text-red-500 hover:text-red-400" : "text-gray-500 hover:text-red-400"}`}
                        onClick={handleFavourite}
                      />
                    </Tooltip>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*  Translate Button */}
        <div className="flex justify-center mt-12">
          <Button
            type="primary"
            size="large"
            icon={<TranslationOutlined />}
            className="!px-16 !h-12 !text-base !rounded-xl !border-none"
            style={{
              background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
              boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
            }}
          >
            Translate
          </Button>
        </div>
        
      </Card>
    </div>
  );
};

export default TranslationPage;