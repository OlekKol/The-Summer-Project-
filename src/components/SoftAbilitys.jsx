import React, { useState, useContext, useEffect, useRef } from "react";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";

export default function SoftAbilitys() {
  const { Themes, currentTheme } = useContext(ThemeContext);
  const [language, setLanguage] = useState("pl");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const texts = {
  pl: {
    content:
      "Szybkie uczenie się: błyskawiczne przyswajanie nowych technologii i narzędzi, szybka adaptacja do zmieniających się wymagań projektowych.\nPewność siebie i asertywność: skuteczna obrona swoich rozwiązań, podejmowanie decyzji i wnoszenie wartościowych opinii w zespole.\nDyscyplina i wytrwałość: konsekwentne dążenie do celów, samodzielne rozwiązywanie problemów i utrzymanie wysokiej jakości pracy.\nKoncentracja i strategia: umiejętność planowania działań, przewidywania wyzwań i efektywnego reagowania na zmiany.\nSkuteczna komunikacja: klarowne przekazywanie złożonych koncepcji technicznych, budowanie relacji i pozycji Grandmastera w zespole.",
    label: "Polski",
  },
  en: {
    content:
      "Fast learning: quickly mastering new technologies and tools, rapid adaptation to changing project requirements.\nConfidence and assertiveness: effectively defending solutions, making decisions, and contributing valuable input to the team.\nDiscipline and perseverance: consistently pursuing goals, solving problems independently, and maintaining high-quality work.\nFocus and strategy: ability to plan actions, anticipate challenges, and respond effectively to changes.\nEffective communication: clearly conveying complex technical concepts, building relationships, and establishing expert standing within the team.",
    label: "English",
  },
  de: {
    content:
      "Schnelles Lernen: rasches Erlernen neuer Technologien und Werkzeuge, schnelle Anpassung an sich ändernde Projektanforderungen.\nSelbstbewusstsein und Durchsetzungsvermögen: effektive Verteidigung von Lösungen, Treffen von Entscheidungen und wertvolle Beiträge zum Team.\nDisziplin und Ausdauer: konsequentes Verfolgen von Zielen, eigenständiges Lösen von Problemen und Aufrechterhaltung hoher Arbeitsqualität.\nKonzentration und Strategie: Fähigkeit, Maßnahmen zu planen, Herausforderungen vorherzusehen und effektiv auf Veränderungen zu reagieren.\nEffektive Kommunikation: komplexe technische Konzepte klar vermitteln, Beziehungen aufbauen und Expertenstatus im Team etablieren.",
    label: "Deutsch",
  },
  es: {
    content:
      "Aprendizaje rápido: dominio ágil de nuevas tecnologías y herramientas, rápida adaptación a los cambios en los requisitos del proyecto.\nConfianza y asertividad: defensa efectiva de las soluciones, toma de decisiones y aporte de ideas valiosas al equipo.\nDisciplina y perseverancia: búsqueda constante de objetivos, resolución independiente de problemas y mantenimiento de un trabajo de alta calidad.\nConcentración y estrategia: capacidad para planificar acciones, anticipar desafíos y responder eficazmente a los cambios.\nComunicación eficaz: transmitir claramente conceptos técnicos complejos, construir relaciones y establecer un estatus de experto dentro del equipo.",
    label: "Español",
  },
  jpn: {
    content:
      "迅速な学習: 新しい技術やツールを素早く習得し、変化するプロジェクト要件に迅速に適応。\n自信と自己主張: 解決策を効果的に守り、意思決定を行い、チームに価値ある意見を提供。\n規律と忍耐力: 目標を一貫して追求し、自立して問題を解決し、高品質な作業を維持。\n集中力と戦略: 行動を計画し、課題を予測し、変化に効果的に対応する能力。\n効果的なコミュニケーション: 複雑な技術的概念を明確に伝え、関係を築き、チーム内で専門家としての地位を確立。",
    label: "日本語",
  },
  chn: {
    content:
      "快速学习: 迅速掌握新技术和工具，快速适应不断变化的项目需求。\n自信与果断: 有效捍卫解决方案，做出决策，并为团队提供有价值的意见。\n纪律与坚持: 持续追求目标，独立解决问题，并保持高质量工作。\n专注与策略: 能够规划行动、预测挑战并有效应对变化。\n有效沟通: 清晰传达复杂技术概念，建立关系，并在团队中树立专家地位。",
    label: "中文",
  },
};



  const themeData = Themes[currentTheme];
  const buttonImg = themeData.buttonImgs?.[0];

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    setIsOpen(false);
  };


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="soft-abilitys-wrapper"
      ref={dropdownRef}
      style={{ fontFamily: themeData.font }}
    >

      <div className="soft-abilitys-content">
        <button onClick={toggleDropdown} className="switchlanguage-btn">
          <img src={buttonImg} alt="Change Language" />
          <span>Currently on {texts[language].label} — click to change</span>
        </button>

        <p className="SoftAbilitys-text">
          {texts[language].content.split("\n").map((line, index) => (
            <React.Fragment key={index}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
      </div>

      {isOpen && (
        <ul className="language-dropdown">
          {Object.keys(texts)
            .filter((lang) => lang !== language)
            .map((lang) => (
              <li
                key={lang}
                onClick={() => changeLanguage(lang)}
                className="language-option"
              >
                {texts[lang].label}
              </li>
            ))}
        </ul>
      )}
    </div>

  );
}
