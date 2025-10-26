const USERS_KEY = 'tixhub_users'
const SESSION_KEY = 'tixhub_session'

function _readUsers(){
  try{
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  }catch(e){return []}
}

function _writeUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function _saveSession(token, email){
  localStorage.setItem(SESSION_KEY, JSON.stringify({token,email}))
}

function signup({name,email,password}){
  const users = _readUsers()
  if(users.find(u=>u.email===email)){
    return {ok:false,error:'Email already registered'}
  }
  const user = {id:Date.now(),name,email,password}
  users.push(user)
  _writeUsers(users)
  const token = btoa(email+':'+Date.now())
  _saveSession(token,email)
  // notify app that auth state changed
  try{ window.dispatchEvent(new Event('tixhub:auth')) }catch(e){}
  return {ok:true,token,user}
}

function login({email,password}){
  const users = _readUsers()
  const user = users.find(u=>u.email===email && u.password===password)
  if(!user) return {ok:false,error:'Invalid credentials'}
  const token = btoa(email+':'+Date.now())
  _saveSession(token,email)
  try{ window.dispatchEvent(new Event('tixhub:auth')) }catch(e){}
  return {ok:true,token,user}
}

function logout(){
  localStorage.removeItem(SESSION_KEY)
  try{ window.dispatchEvent(new Event('tixhub:auth')) }catch(e){}
}

function getSession(){
  try{return JSON.parse(localStorage.getItem(SESSION_KEY))}catch(e){return null}
}

function isAuthenticated(){
  return !!getSession()
}

function currentUser(){
  const s = getSession()
  if(!s) return null
  const users = _readUsers()
  return users.find(u=>u.email===s.email) || null
}

export default {signup,login,logout,isAuthenticated,currentUser}
