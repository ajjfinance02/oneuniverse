import fs from 'fs';
import path from 'path';

export function setBlackListIp(ip) {
  console.log('[We are setting the blacklisted ip]')
  const blacklisted = getAllBlacklists()
  const filePath = path.join(process.cwd(), 'blacklists.json');

  if(!blacklisted.includes(ip)){
    blacklisted.push(ip)
    fs.writeFileSync(filePath, JSON.stringify(blacklisted, null, 2));

  }

}

export function unSetBlackListIp(ip) {
  let blacklisted = getAllBlacklists()
  const filePath = path.join(process.cwd(), 'blacklists.json');
  if(blacklisted.includes(ip)) {
   blacklisted = blacklisted.filter(item => item !== ip)
   fs.writeFileSync(filePath, JSON.stringify(blacklisted, null, 2));
  }
}

export function getAllBlacklists() {
  const filePath = path.join(process.cwd(), 'blacklists.json');
  const blacklisted = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return blacklisted
}

export function isBlackListed(ip) {
  const blacklisted = getAllBlacklists()

  if(blacklisted.includes(ip)){
    return true
  }

  return false

}



export function setWhiteListIp(ip) {
  console.log('[We are setting the whitelisted ip]')
  const whitelisted = getAllWhitelists()
  const filePath = path.join(process.cwd(), 'whitelists.json');

  if(!whitelisted.includes(ip)){
    whitelisted.push(ip)
    fs.writeFileSync(filePath, JSON.stringify(whitelisted, null, 2));

  }

}

export function unSetWhiteListIp(ip) {
  let whitelisted = getAllWhitelists()
  const filePath = path.join(process.cwd(), 'whitelists.json');
  if(whitelisted.includes(ip)) {
    whitelisted = whitelisted.filter(item => item !== ip)
   fs.writeFileSync(filePath, JSON.stringify(whitelisted, null, 2));
  }
}

export function getAllWhitelists() {
  const filePath = path.join(process.cwd(), 'whitelists.json');
  const whitelisted = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return whitelisted
}

export function isWhiteListed(ip) {
  const whitelisted = getAllWhitelists()

  if(whitelisted.includes(ip)){
    return true
  }

  return false

}
