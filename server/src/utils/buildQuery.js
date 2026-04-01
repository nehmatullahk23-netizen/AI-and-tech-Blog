export const buildPostFilter = ({ search, category, tag }) => {
  const filter = {};
  if (search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }];
  if (category) filter.categoryName = category;
  if (tag) filter.tags = tag;
  return filter;
};
