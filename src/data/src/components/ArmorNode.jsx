import { useState } from "react";

export default function ArmorNode({ node, isActive, onSelect }) {
  return (
    <div
      className={`armor-node ${isActive ? "active" : ""}`}
      style={{ top: node.position.top, left: node.position.left }}
      onClick={() => onSelect(node.id)}
      onMouseEnter={() => onSelect(node.id)}
    >
      <div className="node-pulse" />
      <div className="node-label">{node.id}</div>
      <div className="node-line" />
    </div>
  );
}
