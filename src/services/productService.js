import { supabase } from '../lib/supabase';

// دالة لجلب كل المنتجات مع اسم القسم (Category)
export const fetchProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories ( name )
    `);
    
  if (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
  return data;
};