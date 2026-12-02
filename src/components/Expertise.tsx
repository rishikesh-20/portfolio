import React from "react";
import {
  SiScikitlearn, SiLangchain, SiPandas, SiNumpy, SiDatabricks, SiApacheairflow, SiAirbyte,
  SiDuckdb, SiMlflow, SiPython, SiOpenjdk, SiCplusplus, SiJavascript, SiReact, SiStreamlit,
  SiNodedotjs, SiGit,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  TbBinaryTree, TbChartDots, TbFileSearch, TbPrompt, TbDelta, TbTransform,
  TbBuildingWarehouse, TbBooks, TbSql, TbApi, TbChartBar,
} from "react-icons/tb";

// Skills data for the scrolling Skills tile.

// A symbol plus its colour (omitted when the brand colour is too dark to read on dark).
export type SkillIcon = [React.ComponentType<{ "aria-hidden"?: boolean }>, string?];

const skillsCategoryOne = [
  "XGBoost",
  "Scikit-learn",
  "LangChain",
  "Retrieval-Augmented Generation",
  "Prompt Engineering",
  "Pandas",
  "NumPy",
  "Matplotlib"
];

const skillsCategoryTwo = [
  "Databricks",
  "Delta Lake",
  "Apache Airflow",
  "Airbyte",
  "DuckDB",
  "ETL Pipelines",
  "Data Warehousing",
  "MLflow",
  "Unity Catalog",
  "AWS"
];

const skillsCategoryThree = [
  "Python",
  "SQL",
  "Java",
  "C++",
  "JavaScript",
  "React",
  "Streamlit",
  "Node.js",
  "REST APIs",
  "Power BI",
  "Git"
];

export const groups = [
  {
    title: "AI and Machine Learning",
    items: skillsCategoryOne,
  },
  {
    title: "Data Engineering and Cloud",
    items: skillsCategoryTwo,
  },
  {
    title: "Languages and Development",
    items: skillsCategoryThree,
  },
];

// Logos for the strips; skills not listed here get a plain glyph.
// Brand logos where one exists (Simple Icons); a fitting symbol otherwise (Tabler).
export const ICONS: Record<string, SkillIcon> = {
  XGBoost: [TbBinaryTree, "#1A9FDB"],
  Matplotlib: [TbChartDots, "#4C9ED9"],
  "Retrieval-Augmented Generation": [TbFileSearch, "#10A37F"],
  "Prompt Engineering": [TbPrompt, "#A78BFA"],
  "Delta Lake": [TbDelta, "#00ADD4"],
  "ETL Pipelines": [TbTransform, "#F59E0B"],
  "Data Warehousing": [TbBuildingWarehouse, "#29B5E8"],
  "Unity Catalog": [TbBooks, "#FF3621"],
  SQL: [TbSql, "#6CA0DC"],
  "REST APIs": [TbApi, "#22C55E"],
  "Power BI": [TbChartBar, "#F2C811"],
  "Scikit-learn": [SiScikitlearn, "#F7931E"],
  LangChain: [SiLangchain],
  Pandas: [SiPandas, "#E70488"],
  NumPy: [SiNumpy, "#4DABCF"],
  Databricks: [SiDatabricks, "#FF3621"],
  "Apache Airflow": [SiApacheairflow, "#017CEE"],
  Airbyte: [SiAirbyte, "#615EFF"],
  DuckDB: [SiDuckdb, "#FFC800"],
  MLflow: [SiMlflow, "#0194E2"],
  AWS: [FaAws, "#FF9900"],
  Python: [SiPython, "#3776AB"],
  Java: [SiOpenjdk, "#ED8B00"],
  "C++": [SiCplusplus, "#00599C"],
  JavaScript: [SiJavascript, "#F7DF1E"],
  React: [SiReact, "#61DAFB"],
  Streamlit: [SiStreamlit, "#FF4B4B"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  Git: [SiGit, "#F05032"],
};
