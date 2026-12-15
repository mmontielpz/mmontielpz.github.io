import styles from "./PhysicalAi.module.css";
import EngineeringIcon, { type EngineeringIconName } from "./EngineeringIcon";

type Stage = { title: string; detail: string; icon: EngineeringIconName; target?: boolean };
type DiagramContent = {
  title: string;
  description: string;
  caption: string;
  stages: readonly Stage[];
  support?: Stage;
  cycle?: boolean;
};

function DiagramNode({ stage, x, y, width, height, stacked, support }: {
  stage: Stage;
  x: number;
  y: number;
  width: number;
  height: number;
  stacked?: boolean;
  support?: boolean;
}) {
  const iconSize = stacked ? 27 : 34;
  const iconX = stacked ? 18 : (width - iconSize) / 2;
  const iconY = stacked ? (height - iconSize) / 2 : 17;
  const textX = stacked ? 64 : width / 2;
  const textY = stacked ? height / 2 - 3 : 73;
  return (
    <g transform={`translate(${x} ${y})`} textAnchor={stacked ? "start" : "middle"}>
      <rect className={support ? styles.support : stage.target ? styles.target : styles.node} width={width} height={height} rx="7" />
      <g className={styles.diagramIcon} transform={`translate(${iconX} ${iconY})`}>
        <EngineeringIcon name={stage.icon} size={iconSize} />
      </g>
      <text className={styles.nodeTitle} x={textX} y={textY}>{stage.title}</text>
      <text className={styles.nodeDetail} x={textX} y={textY + 19}>{stage.detail}</text>
    </g>
  );
}

function DiagramLayout({ id, diagram, stacked }: { id: string; diagram: DiagramContent; stacked?: boolean }) {
  const { title, description, stages, support, cycle } = diagram;
  const width = stacked ? 340 : 1000;
  const inset = 18;
  const gap = stacked ? 24 : 28;
  const nodeHeight = stacked ? 62 : 109;
  const nodeWidth = stacked ? width - 2 * inset : (width - 2 * inset - (stages.length - 1) * gap) / stages.length;
  const step = stacked ? nodeHeight + gap : nodeWidth + gap;
  const pathHeight = stacked ? nodeHeight + (stages.length - 1) * step : nodeHeight;
  const height = pathHeight + 2 * inset + (support ? nodeHeight + gap : cycle && !stacked ? 29 : 0);
  const center = width / 2;
  const supportWidth = stacked ? nodeWidth : 262;
  const supportY = inset + pathHeight + gap;
  const middleY = inset + nodeHeight / 2;
  const firstX = inset + nodeWidth / 2;
  const lastX = firstX + (stages.length - 1) * step;

  return (
    <svg
      className={stacked ? styles.stackedDiagram : styles.wideDiagram}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-description`}>{description}</desc>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path className={styles.arrow} d="m1 1 6 3-6 3" />
        </marker>
      </defs>
      {stages.map((stage, index) => {
        const x = inset + (stacked ? 0 : index * step);
        const y = inset + (stacked ? index * step : 0);
        const line = stacked
          ? `M ${center} ${y + nodeHeight + 3} v ${gap - 6}`
          : `M ${x + nodeWidth + 3} ${middleY} h ${gap - 6}`;
        return (
          <g key={stage.title}>
            <DiagramNode stage={stage} x={x} y={y} width={nodeWidth} height={nodeHeight} stacked={stacked} />
            {index < stages.length - 1 && (
              <path className={support ? styles.dashedConnector : styles.connector} d={line} markerEnd={`url(#${id}-arrow)`} />
            )}
          </g>
        );
      })}
      {cycle && (
        <path
          className={styles.dashedConnector}
          d={stacked
            ? `M ${inset - 2} ${middleY + pathHeight - nodeHeight} H 7 V ${middleY} H ${inset - 3}`
            : `M ${lastX} ${inset + nodeHeight + 3} v 20 H ${firstX} v -20`}
          markerEnd={`url(#${id}-arrow)`}
        />
      )}
      {support && (
        <g>
          <path
            className={styles.dashedConnector}
            d={stacked
              ? `M ${inset - 2} ${supportY + nodeHeight / 2} H 7 V ${middleY + 2 * step} H ${inset - 3}`
              : `M ${center} ${supportY - 3} V ${inset + nodeHeight + 3}`}
          />
          <DiagramNode stage={support} x={center - supportWidth / 2} y={supportY} width={supportWidth} height={nodeHeight} stacked={stacked} support />
        </g>
      )}
    </svg>
  );
}

export default function Diagram({ id, diagram }: { id: string; diagram: DiagramContent }) {
  return (
    <figure className={styles.diagram}>
      <DiagramLayout id={`${id}-wide`} diagram={diagram} />
      <DiagramLayout id={`${id}-stacked`} diagram={diagram} stacked />
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
