const TICKETS_KEY = 'tixhub_tickets'

function _read(){
  try{ return JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]') }catch(e){return []}
}

function _write(items){
  localStorage.setItem(TICKETS_KEY, JSON.stringify(items))
}

function getAll(){
  return _read()
}

function create({title,description}){
  const items = _read()
  const ticket = {id:Date.now(),title,description,status:'open',createdAt:new Date().toISOString()}
  items.unshift(ticket)
  _write(items)
  return ticket
}

function update(id, data){
  const items = _read()
  const idx = items.findIndex(t=>t.id===id)
  if(idx===-1) return null
  items[idx] = {...items[idx],...data}
  _write(items)
  return items[idx]
}

function remove(id){
  const items = _read()
  const remaining = items.filter(t=>t.id!==id)
  _write(remaining)
  return true
}

function stats(){
  const items = _read()
  const total = items.length
  const open = items.filter(t=>t.status==='open').length
  const resolved = items.filter(t=>t.status==='resolved').length
  return {total,open,resolved}
}

export default {getAll,create,update,remove,stats}
