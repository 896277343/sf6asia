import { products } from "@/lib/catalogue-data";

export type ProductTopic = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string[];
  groups: string[];
  productSlugs?: string[];
  selection: Array<[string, string]>;
  faqs: Array<[string, string]>;
};

export const productTopics: ProductTopic[] = [
  {
    slug: "sf6-gas-handling-equipment",
    title: "SF6 Gas Handling Equipment for Recovery and Refilling",
    shortTitle: "SF6 gas handling",
    description: "Compare SF6 service carts for gas recovery, evacuation, filtration, storage, and controlled refilling.",
    intro: [
      "SF6 gas handling equipment connects the main maintenance steps: recovering gas from equipment, evacuating the compartment, filtering transferred gas, storing it safely, and refilling under controlled conditions.",
      "Selection should be based on gas quantity, required final recovery pressure, evacuation speed, storage method, site access, power supply, and the documentation required by the project.",
    ],
    groups: ["SF6 Service carts"],
    selection: [["Gas quantity", "Match recovery and storage capacity to the largest compartment."], ["Recovery endpoint", "Confirm the required final pressure or vacuum for the maintenance procedure."], ["Site logistics", "Check dimensions, modularity, hose length, power supply, and transport access."], ["Gas quality", "Confirm filtration, drying, oil-free transfer, and analysis requirements."]],
    faqs: [["What does an SF6 service cart do?", "It can combine recovery, evacuation, filtration, storage, and refilling functions. The exact functions depend on the model and configuration."], ["How is service-cart capacity selected?", "Use the compartment gas mass, target recovery time, storage arrangement, recovery endpoint, and available site power."], ["Does every cart include a storage tank?", "No. Tank size and cylinder connection arrangements vary by model and should be confirmed before ordering."]],
  },
  {
    slug: "sf6-gas-analyzers",
    title: "SF6 Gas Analyzers for Purity, Moisture, and By-products",
    shortTitle: "SF6 gas analyzers",
    description: "Select SF6 gas analyzers for purity, moisture, decomposition products, and gas-quality verification.",
    intro: ["SF6 gas analysis supports condition assessment before maintenance, verifies recovered or treated gas, and provides evidence before refilling.", "The required instrument depends on the parameters to measure, measuring range, sampling method, response time, data recording, and field operating conditions."],
    groups: ["SF6 Gas analyzer"],
    selection: [["Parameters", "Define whether purity, moisture, decomposition products, or several values are required."], ["Sampling", "Confirm pressure, connectors, gas return, and sample-gas handling."], ["Field use", "Review warm-up time, battery endurance, display, storage, and portability."], ["Documentation", "Confirm calibration and test-document requirements for the destination."]],
    faqs: [["Which SF6 parameters are commonly analyzed?", "Typical checks include purity, moisture, and selected decomposition products. Available channels vary by instrument."], ["Should gas be analyzed before refilling?", "Analysis is commonly used to verify gas condition before reuse, but the project procedure determines the required checks."], ["Is calibration documentation the same for every analyzer?", "No. Calibration scope and document availability must be confirmed for the selected model and market."]],
  },
  {
    slug: "sf6-leak-detection",
    title: "SF6 Leak Detection Equipment for Inspection and Monitoring",
    shortTitle: "SF6 leak detection",
    description: "Compare portable and fixed SF6 leak detection equipment for inspection, maintenance, and continuous monitoring.",
    intro: ["Portable SF6 leak detectors support inspection and fault tracing, while fixed systems support continuous supervision of selected rooms or equipment areas.", "Selection depends on detection method, sensitivity, response time, sampling arrangement, alarm outputs, monitoring points, and the working environment."],
    groups: ["SF6 Leakage Detector"],
    selection: [["Inspection mode", "Choose portable fault tracing or fixed continuous monitoring."], ["Detection performance", "Confirm sensitivity, range, response, recovery, and selectivity."], ["Installation", "For fixed systems, define channels, sampling points, alarms, and communication."], ["Maintenance", "Review calibration, sensor life, filters, battery, and routine test needs."]],
    faqs: [["Portable or fixed SF6 leak detection?", "Portable units suit inspection and troubleshooting; fixed systems suit continuous multi-point supervision."], ["Is sensitivity the only selection factor?", "No. Response time, selectivity, recovery, calibration, environment, and maintainability also matter."], ["Can one detector cover every site?", "Not necessarily. The target equipment, monitoring area, background gases, and procedure determine the suitable method."]],
  },
  {
    slug: "sf6-density-monitoring",
    title: "SF6 Gas Density Monitoring for Switchgear Assets",
    shortTitle: "SF6 density monitoring",
    description: "Explore SF6 density indicators, transmitters, and monitoring products for switchgear condition visibility.",
    intro: ["SF6 density monitoring helps operators observe gas-density conditions in gas-insulated electrical equipment and identify changes that require review.", "The correct device depends on pressure and temperature conditions, display and signal requirements, connection format, alarm contacts, and integration with the asset monitoring system."],
    groups: ["SF6 Gas Density"],
    selection: [["Measurement", "Confirm density, pressure, temperature compensation, and display requirements."], ["Outputs", "Define alarm contacts, transmitter signals, or digital communication."], ["Connection", "Match the mechanical interface and installation arrangement."], ["Asset integration", "Confirm how readings and alarms enter the monitoring workflow."]],
    faqs: [["Why monitor SF6 density rather than pressure alone?", "Density supervision can account for temperature-related pressure changes, depending on the device design."], ["Can density devices provide remote signals?", "Some models provide transmitter, alarm, or communication outputs; confirm the selected model."], ["Are connection formats universal?", "No. Mechanical and electrical interfaces must be matched to the equipment design."]],
  },
  {
    slug: "sf6-recovery-and-purification",
    title: "SF6 Recovery, Purification, and Gas Reuse Equipment",
    shortTitle: "SF6 recovery and purification",
    description: "Review equipment for SF6 recovery, filtration, purification, regeneration, analysis, and controlled reuse.",
    intro: ["Recovered SF6 may require particle removal, drying, adsorption, circulation purification, or more specialized separation before a reuse decision can be made.", "Equipment selection begins with the contamination profile, gas quantity, target quality, recovery endpoint, storage method, analysis plan, and applicable project requirements."],
    groups: [],
    productSlugs: ["sf6-regeneration", "rf151m-mixed-gas-recovery-separation", "sf6-service-carts"],
    selection: [["Gas condition", "Identify moisture, particles, decomposition products, air, oil, or mixed-gas concerns."], ["Treatment goal", "Define filtration, regeneration, separation, or reuse-verification needs."], ["Throughput", "Match treatment rate and storage to batch size and work schedule."], ["Verification", "Define sampling, analysis, records, and release criteria before reuse."]],
    faqs: [["Is filtration the same as regeneration?", "No. Filtration removes selected contaminants; regeneration or separation may require additional treatment stages."], ["Can recovered SF6 always be reused?", "Reuse depends on verified gas condition and applicable technical, contractual, and regulatory requirements."], ["What information is needed for equipment selection?", "Provide gas quantity, known contamination, target quality, required throughput, utilities, storage method, and destination."]],
  },
  {
    slug: "gis-manufacturing-gas-systems",
    title: "SF6 Gas Systems for GIS Manufacturing and Testing",
    shortTitle: "GIS manufacturing systems",
    description: "Plan SF6 gas handling systems for GIS production, evacuation, filling, recovery, testing, and gas management.",
    intro: ["GIS manufacturing may require coordinated evacuation, controlled filling, recovery, storage, analysis, piping, and process records rather than a single portable machine.", "System definition should follow production volume, compartment sizes, takt time, gas-quality controls, factory layout, utilities, interfaces, and the required automation level."],
    groups: ["SF6 Gas System"],
    selection: [["Production demand", "Define compartment volumes, shifts, throughput, and simultaneous work points."], ["Process scope", "Map evacuation, filling, recovery, analysis, storage, and transfer steps."], ["Factory interface", "Confirm layout, piping, utilities, controls, ventilation, and safety interfaces."], ["Records", "Define batch, measurement, alarm, and maintenance data requirements."]],
    faqs: [["How does a factory gas system differ from a service cart?", "A factory system can coordinate multiple process stations, storage, piping, controls, and records."], ["What is needed before system design?", "Provide process flow, gas volumes, cycle targets, layout, utilities, interfaces, and documentation requirements."], ["Can the system scope be modular?", "The scope can be divided into functional modules, but final configuration must be engineered for the project."]],
  },
  {
    slug: "hydrogen-analyzers-and-sensors",
    title: "Hydrogen Analyzers and Sensors for Gas Quality",
    shortTitle: "Hydrogen analyzers and sensors",
    description: "Compare hydrogen purity analyzers, oxygen analyzers, concentration sensors, and online measurement products.",
    intro: ["Hydrogen measurement products cover portable gas-quality checks, continuous online analysis, and sensing components for equipment integration.", "Selection depends on the target parameter, expected gas composition, range, accuracy, response, sample conditions, installation, outputs, and hazardous-area requirements."],
    groups: ["H2 Gas analyzers", "H2 Sensors", "H2 Process Monitoring"],
    selection: [["Parameter", "Define purity, oxygen, concentration, moisture, or process measurement."], ["Measurement mode", "Choose portable sampling, online analysis, or embedded sensing."], ["Gas conditions", "Confirm composition, pressure, temperature, flow, and possible interference."], ["Integration", "Review outputs, communication, enclosure, installation, and service access."]],
    faqs: [["Analyzer or sensor?", "Analyzers provide an instrument-level measurement system; sensors can be components integrated into equipment."], ["Portable or online hydrogen analysis?", "Portable instruments suit periodic checks; online instruments suit continuous supervision."], ["What gas information is needed?", "Provide expected composition, target range, pressure, temperature, flow, contaminants, and installation conditions."]],
  },
  {
    slug: "hydrogen-leak-monitoring",
    title: "Hydrogen Leak Detection and Multi-point Monitoring",
    shortTitle: "Hydrogen leak monitoring",
    description: "Compare portable hydrogen leak detectors and fixed multi-channel monitoring for generators and industrial areas.",
    intro: ["Hydrogen leak detection supports routine inspection, troubleshooting, and fixed safety monitoring around hydrogen-cooled generators and industrial gas systems.", "The monitoring concept should consider likely leak points, ventilation, sensor locations, measuring range, alarms, channels, communications, maintenance access, and site safety rules."],
    groups: ["H2 Leakage monitoring"],
    selection: [["Coverage", "Define portable inspection routes or fixed monitoring points."], ["Environment", "Review ventilation, temperature, humidity, background gases, and area classification."], ["Alarm strategy", "Define thresholds, relays, local indication, communication, and response actions."], ["Maintenance", "Plan bump checks, calibration, sensor replacement, and records."]],
    faqs: [["Where should fixed hydrogen sensors be installed?", "Locations depend on leak sources, airflow, enclosure geometry, equipment design, and the site risk assessment."], ["Do portable detectors replace fixed monitoring?", "No. They support inspection and troubleshooting but do not provide continuous unattended coverage."], ["How many monitoring channels are needed?", "Count the defined monitoring points and allow for the system architecture, zoning, and future expansion."]],
  },
];

export function getProductTopic(slug: string) {
  return productTopics.find((topic) => topic.slug === slug);
}

export function getProductsForTopic(topic: ProductTopic) {
  return products.filter((product) =>
    topic.productSlugs?.includes(product.slug) || topic.groups.includes(product.group),
  );
}

export function getTopicsForProduct(product: (typeof products)[number]) {
  return productTopics.filter((topic) =>
    topic.productSlugs?.includes(product.slug) || topic.groups.includes(product.group),
  );
}
