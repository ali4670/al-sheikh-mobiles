import { supabase } from './supabase'

export const createOrder = async (orderData) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
  
  if (error) throw error
  return data ? data[0] : null
}

export const getOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export const updateOrderStatus = async (orderId, status) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()
  
  if (error) throw error
  return data ? data[0] : null
}

export const subscribeToOrders = (onNewOrder) => {
  return supabase
    .channel('orders_channel')
    .on('postgres_changes', { event: 'INSERT', table: 'orders' }, (payload) => {
      onNewOrder(payload.new)
    })
    .subscribe()
}
