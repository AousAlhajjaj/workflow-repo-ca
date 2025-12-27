export function isActivePath(currentPath, targetPath) {
  if (currentPath === targetPath) {
    return true;
  }

  if (targetPath === '/' && (currentPath === '/' || currentPath === '/index.html')) {
    return true;
  }

  if (targetPath !== '/' && currentPath.startsWith(targetPath)) {
    return true;
  }

  return false;
}
