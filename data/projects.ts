export type ProjectSection = {
  title: string;
  content: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  intro: string;
  role: string;
  tools: string[];
  githubUrl: string;
  visual: {
    background: string;
  };
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "it-operations-access-analytics",
    title: "IT Operations and Access Management Analytics",
    category: "Operations Analytics",
    year: "2026",
    summary:
      "A cross-functional analytics project designed to improve visibility into incidents, access requests, access reviews, and audit findings across Microsoft Teams and SharePoint.",
    intro:
      "This project turns fragmented operational records into a structured analytics model that helps IT, security, compliance, and service owners identify delays, control gaps, and recurring operational risk.",
    role: "Data Analyst and Project Lead",
    tools: ["SQL", "SQLite", "Tableau", "Excel", "Data Modeling"],
    githubUrl: "https://github.com/stutip1/IT-Operations-Analytics",
    visual: {
      background: "linear-gradient(135deg, #263b52 0%, #4f7188 52%, #b9c8ce 100%)"
    },
    sections: [
      {
        title: "Overview",
        content:
          "The project creates a unified reporting layer for four operational domains: incidents, access requests, access reviews, and audit findings. The final model supports both operational KPIs and control-focused analysis."
      },
      {
        title: "Problem",
        content:
          "Data was distributed across separate files and processes, making it difficult to measure SLA performance, approval delays, overdue reviews, active expired access, and unresolved audit issues in one place."
      },
      {
        title: "Role",
        content:
          "I defined the business questions, designed the datasets, validated the data, wrote SQL for analysis, and translated the results into a recruiter-friendly business intelligence case study."
      },
      {
        title: "Architecture",
        content:
          "Four source datasets are standardized into relational tables, validated with row-level checks, queried through SQL, and presented through an analytics dashboard. Shared fields such as platform and department allow analysis across domains."
      },
      {
        title: "Dataset",
        content:
          "The model includes incidents, access requests, access reviews, and audit findings. Each table has a clearly defined grain and uses identifiers, dates, status values, organizational dimensions, and calculated performance fields."
      },
      {
        title: "Data Pipeline",
        content:
          "CSV source files are cleaned in Excel, imported into SQLite, validated for data types and missing values, and queried through reusable SQL scripts. Outputs are then connected to Tableau for visualization."
      },
      {
        title: "SQL or Python Work",
        content:
          "SQL queries calculate incident frequency, average resolution time, SLA compliance, access approval time, expired active access, review completion performance, remediation outcomes, and common audit violations."
      },
      {
        title: "Dashboard",
        content:
          "The dashboard is organized around operational health, access governance, and audit risk. It uses KPI cards, trend views, category comparisons, and department-level breakdowns."
      },
      {
        title: "Results",
        content:
          "The analysis establishes a repeatable framework for identifying bottlenecks and control gaps without relying on manual review of separate operational files."
      },
      {
        title: "Business Impact",
        content:
          "The project demonstrates how a shared reporting model can support better prioritization, faster investigation, and more consistent communication among IT operations, IAM, and compliance stakeholders."
      },
      {
        title: "Challenges",
        content:
          "The main challenge was maintaining consistent field definitions across different operational processes. I addressed this by defining table grain, KPI logic, and data-quality rules before building the dashboard."
      }
    ]
  },
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn Prediction and Business Analysis",
    category: "Predictive Analytics",
    year: "2026",
    summary:
      "An analytics and machine-learning case study focused on identifying churn patterns, evaluating model performance, and translating predictions into retention decisions.",
    intro:
      "This project combines exploratory analysis, feature preparation, model evaluation, and business interpretation to explain which customer behaviors are associated with churn.",
    role: "Data Analyst and Machine Learning Contributor",
    tools: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter"],
    githubUrl: "https://github.com/stutip1",
    visual: {
      background: "linear-gradient(135deg, #4d2f44 0%, #94647d 54%, #d5bec8 100%)"
    },
    sections: [
      {
        title: "Overview",
        content:
          "The project studies customer-level attributes and service behavior to understand churn risk and build an interpretable prediction workflow."
      },
      {
        title: "Problem",
        content:
          "Churn analysis often stops at model accuracy. The real business need is to identify actionable risk segments and distinguish useful predictive signals from correlations that cannot guide intervention."
      },
      {
        title: "Role",
        content:
          "I prepared the data, performed exploratory analysis, compared model behavior, documented limitations, and organized the findings into a business-focused case study."
      },
      {
        title: "Architecture",
        content:
          "The workflow moves from raw customer records to data cleaning, exploratory analysis, feature transformation, model training, evaluation, and business interpretation."
      },
      {
        title: "Dataset",
        content:
          "The dataset contains customer demographics, service usage, account information, and a churn outcome. Feature definitions are documented to avoid ambiguous interpretation."
      },
      {
        title: "Data Pipeline",
        content:
          "Data is loaded in Python, checked for missing and inconsistent values, converted into analysis-ready types, encoded where necessary, and split into training and evaluation sets."
      },
      {
        title: "SQL or Python Work",
        content:
          "Python is used for data profiling, visualization, preprocessing, model training, confusion-matrix analysis, feature interpretation, and reproducible notebook documentation."
      },
      {
        title: "Dashboard",
        content:
          "The planned dashboard emphasizes churn distribution, customer segments, service characteristics, and model outcomes rather than presenting a single accuracy number."
      },
      {
        title: "Results",
        content:
          "The case study shows how model evaluation should include class-level errors and operational usefulness, not only aggregate accuracy."
      },
      {
        title: "Business Impact",
        content:
          "The output can support retention teams by identifying high-risk customer segments and clarifying which factors should be investigated before designing an intervention."
      },
      {
        title: "Challenges",
        content:
          "The main risk is overstating causality. Predictive relationships do not prove that changing a feature will prevent churn, so the case study separates predictive evidence from business hypotheses."
      }
    ]
  },
  {
    slug: "insurance-data-platform-modernization",
    title: "Insurance Data Platform Modernization",
    category: "Data Engineering",
    year: "2025",
    summary:
      "A medallion-based modernization pattern for converting legacy actuarial and insurance batch jobs into governed, reusable Databricks pipelines.",
    intro:
      "This case study presents a scalable framework for modernizing a large portfolio of legacy batch jobs while preserving business logic, auditability, and data-quality controls.",
    role: "Data Engineer",
    tools: ["Databricks", "PySpark", "Delta Lake", "ADLS Gen2", "Azure SQL"],
    githubUrl: "https://github.com/stutip1",
    visual: {
      background: "linear-gradient(135deg, #2e4a3e 0%, #5f8d74 52%, #c4d2c7 100%)"
    },
    sections: [
      {
        title: "Overview",
        content:
          "The work focuses on converting legacy actuarial and insurance processing jobs into a standardized medallion architecture with reusable ingestion, transformation, validation, and publishing patterns."
      },
      {
        title: "Problem",
        content:
          "A large estate of job-specific logic creates duplicated code, inconsistent validation, unclear table grain, and operational risk. A direct one-to-one rewrite would preserve those weaknesses."
      },
      {
        title: "Role",
        content:
          "I analyzed legacy job logic, mapped source and target tables, defined grain, built PySpark transformations, validated outputs, and helped establish reusable design standards."
      },
      {
        title: "Architecture",
        content:
          "Bronze preserves raw source data, Silver applies business rules at clearly defined grains, and Gold publishes reporting-ready tables. Shared frameworks handle parameters, logging, schema checks, and idempotent writes."
      },
      {
        title: "Dataset",
        content:
          "The platform processes policy, policy-year, coverage, premium, actuarial, and reference data. Each output table is assigned a grain before transformation logic is implemented."
      },
      {
        title: "Data Pipeline",
        content:
          "Source files are ingested into ADLS-backed Delta tables, transformed with PySpark, validated through row counts, schema comparisons, key checks, and hashes, and then published to downstream reporting layers."
      },
      {
        title: "SQL or Python Work",
        content:
          "PySpark notebooks implement joins, unions, text parsing, derived fields, parameter handling, schema enforcement, and repeatable Delta writes. SQL supports validation and reporting models."
      },
      {
        title: "Dashboard",
        content:
          "Gold-layer outputs are designed for Azure SQL and Power BI consumers, with reporting models separated from raw operational transformations."
      },
      {
        title: "Results",
        content:
          "The framework reduces job-by-job inconsistency and creates a repeatable migration pattern that can scale across a large legacy processing estate."
      },
      {
        title: "Business Impact",
        content:
          "A standardized architecture improves maintainability, auditability, onboarding, and the reliability of actuarial and insurance reporting pipelines."
      },
      {
        title: "Challenges",
        content:
          "The hardest issue is preserving legacy business behavior without reproducing legacy design debt. The solution is to separate business rules from framework concerns and validate at the correct grain."
      }
    ]
  },
  {
    slug: "financial-reporting-power-bi",
    title: "Financial Reporting and Power BI Automation",
    category: "Business Intelligence",
    year: "2024",
    summary:
      "A reporting workflow that replaces repetitive spreadsheet processes with structured SQL, Power Query transformations, and decision-focused Power BI dashboards.",
    intro:
      "This project demonstrates how financial reporting can be redesigned around repeatable data preparation, clear KPI definitions, and interactive decision support.",
    role: "Financial Analyst",
    tools: ["Power BI", "SQL", "Power Query", "Excel", "Data Visualization"],
    githubUrl: "https://github.com/stutip1",
    visual: {
      background: "linear-gradient(135deg, #59462d 0%, #a18154 52%, #d9c9ab 100%)"
    },
    sections: [
      {
        title: "Overview",
        content:
          "The reporting solution consolidates financial and operational inputs into a structured model used for recurring management reporting and analysis."
      },
      {
        title: "Problem",
        content:
          "Manual spreadsheet reporting is slow, difficult to audit, and vulnerable to inconsistent formulas. Decision-makers also lose time reconciling multiple versions of the same metric."
      },
      {
        title: "Role",
        content:
          "I gathered reporting requirements, cleaned and modeled source data, wrote SQL queries, created Power Query transformations, and designed Power BI dashboards."
      },
      {
        title: "Architecture",
        content:
          "Source files and database extracts are standardized through SQL and Power Query, loaded into a dimensional model, and presented through Power BI reports with documented KPI logic."
      },
      {
        title: "Dataset",
        content:
          "The model includes financial transactions, categories, time periods, departments, and supporting operational attributes required for variance and trend analysis."
      },
      {
        title: "Data Pipeline",
        content:
          "Recurring extracts are cleaned, typed, reconciled, and transformed into reusable tables. Refresh steps replace manual copy-and-paste reporting processes."
      },
      {
        title: "SQL or Python Work",
        content:
          "SQL is used to aggregate transaction data, define reporting periods, reconcile totals, and generate consistent inputs for Power BI."
      },
      {
        title: "Dashboard",
        content:
          "The dashboard emphasizes trend analysis, category performance, variance review, and drill-down paths for management users."
      },
      {
        title: "Results",
        content:
          "The workflow reduces repetitive preparation and produces a more consistent reporting process with clearer metric ownership."
      },
      {
        title: "Business Impact",
        content:
          "Automated preparation gives stakeholders faster access to reliable information and lets analysts spend more time interpreting results instead of rebuilding reports."
      },
      {
        title: "Challenges",
        content:
          "The major challenge was reconciling inconsistent source definitions. The solution was to document business rules and validate totals before visualizing the data."
      }
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
