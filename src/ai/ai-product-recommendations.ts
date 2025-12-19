'use server';

/**
 * @fileOverview Provides AI-powered product recommendations based on user browsing history.
 *
 * - getProductRecommendations - A function that returns product recommendations.
 * - ProductRecommendationInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  browsingHistory: z.array(
    z.string().describe('Product IDs of the products browsed by the user')
  ).describe('The browsing history of the user, represented as an array of product IDs.'),
  productAttributes: z.record(z.any()).describe('A dictionary of product attributes keyed by product ID.'),
  purchasePatterns: z.array(
    z.object({
      productID: z.string(),
      relatedProductID: z.string(),
      frequency: z.number().int().min(0),
    })
  ).describe('Purchase patterns data, containing product relations and their frequency.'),
  userDemographics: z.record(z.any()).optional().describe('Optional user demographics data.'),
  numRecommendations: z.number().int().min(1).max(10).default(3).describe('The number of product recommendations to return.'),
});

export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  recommendedProducts: z.array(
    z.string().describe('An array of recommended product IDs.')
  ).describe('The list of product recommendations based on the user browsing history, product attributes, purchase patterns and user demographics.'),
});

export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationInput): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are an expert e-commerce product recommendation engine.

  Based on the user's browsing history, product attributes, purchase patterns, and user demographics, you will recommend a list of products that the user may be interested in.

  The number of product recommendations to return is: {{{numRecommendations}}}

  The browsing history of the user is:
  {{#if browsingHistory}}
    {{#each browsingHistory}}
      - {{{this}}}
    {{/each}}
  {{else}}
    The user has no browsing history.
  {{/if}}

  Product Attributes:
  {{#each productAttributes}}
    - Product ID: {{@key}}, Attributes: {{this}}
  {{/each}}

  Purchase Patterns:
  {{#if purchasePatterns}}
    {{#each purchasePatterns}}
      - Product ID: {{{productID}}}, Related Product ID: {{{relatedProductID}}}, Frequency: {{{frequency}}}
    {{/each}}
  {{else}}
    There are no purchase patterns available.
  {{/if}}

  User Demographics:
  {{#if userDemographics}}
    {{userDemographics}}
  {{else}}
    No user demographics available.
  {{/if}}

  Return ONLY a JSON array of product IDs in the "recommendedProducts" field.
  Do not return anything else.
  `, 
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    return output!;
  }
);
