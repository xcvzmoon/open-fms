import { type ESTree, defineRule } from "vite-plus/lint/plugins";

type ObjectNode =
  | ESTree.ObjectExpression
  | ESTree.TSInterfaceBody
  | ESTree.TSTypeLiteral;

export const requireMultilineObjectPropertiesRule = defineRule({
  meta: {
    type: "layout",
    docs: {
      description:
        "Require multiline object literals and object types with multiple members. Object literals containing only shorthand properties and spreads may stay inline.",
    },
    messages: {
      multiline:
        "Put each object property on a separate line between the braces.",
      multilineType:
        "Put each object type member on a separate line between the braces.",
    },
  },
  createOnce: (context) => {
    function checkMembers(
      node: ObjectNode,
      members: readonly ESTree.Node[],
      messageId: "multiline" | "multilineType",
    ): void {
      if (members.length <= 1) {
        return;
      }

      let previousLine = node.loc.start.line;

      for (const member of members) {
        if (member.loc.start.line <= previousLine) {
          context.report({ node, messageId });
          return;
        }

        previousLine = member.loc.end.line;
      }

      if (node.loc.end.line <= previousLine) {
        context.report({ node, messageId });
      }
    }

    return {
      ObjectExpression: (node) => {
        if (
          node.properties.every(
            (property) =>
              property.type === "SpreadElement" ||
              (property.type === "Property" && property.shorthand),
          )
        ) {
          return;
        }

        checkMembers(node, node.properties, "multiline");
      },
      TSInterfaceBody: (node) => {
        checkMembers(node, node.body, "multilineType");
      },
      TSTypeLiteral: (node) => {
        checkMembers(node, node.members, "multilineType");
      },
    };
  },
});
