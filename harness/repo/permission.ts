export type Permission = {
  action: string;
  resource: string;
  sub?: string;
};

// A name has no whitespace, ':' or '*', and is not empty.
const isName = (part: string) => /^[^\s:*]+$/.test(part);

// 'action:resource' or 'action:resource:sub'. The action
// and the sub can be '*'; the resource is always a name.
export function parse(text: string): Permission {
  const parts = text.split(':');
  const [action, resource, sub] = parts;
  const valid =
    (parts.length === 2 || parts.length === 3) &&
    (action === '*' || isName(action)) &&
    isName(resource) &&
    (sub === undefined || sub === '*' || isName(sub));
  if (!valid) {
    throw new Error(`Invalid permission: '${text}'`);
  }
  return { action, resource, sub };
}

// The permission a request needs is one concrete action.
export function parseRequired(text: string): Permission {
  const required = parse(text);
  if (required.action === '*' || required.sub === '*') {
    throw new Error(`A request has no '*': '${text}'`);
  }
  return required;
}

// Does the granted permission cover the required one?
// A sub '*' covers any sub, but a grant without a sub
// covers only requests without one.
export function implies(
  granted: Permission,
  required: Permission,
): boolean {
  const anySub =
    granted.sub === '*' && required.sub !== undefined;
  const sameAction =
    granted.action === '*' ||
    granted.action === required.action;
  return (
    sameAction &&
    granted.resource === required.resource &&
    (granted.sub === required.sub || anySub)
  );
}
