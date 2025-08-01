import { gql } from '@apollo/client';

// Queries
export const GET_ORDERS = gql`
  query GetOrders {
    orders {
      _id
      description
      date
      isSelected
      selectedBy
      createdAt
      updatedAt
    }
  }
`;

export const GET_ORDER = gql`
  query GetOrder($id: ID!) {
    order(id: $id) {
      _id
      description
      date
      isSelected
      selectedBy
      createdAt
      updatedAt
    }
  }
`;

// Mutations
export const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(createOrderInput: $input) {
      _id
      description
      date
      isSelected
      selectedBy
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_ORDER = gql`
  mutation UpdateOrder($input: UpdateOrderInput!) {
    updateOrder(updateOrderInput: $input) {
      _id
      description
      date
      isSelected
      selectedBy
      updatedAt
    }
  }
`;

export const SELECT_ORDER = gql`
  mutation SelectOrder($input: SelectOrderInput!) {
    selectOrder(selectOrderInput: $input) {
      _id
      description
      date
      isSelected
      selectedBy
      updatedAt
    }
  }
`;

export const DESELECT_ORDER = gql`
  mutation DeselectOrder($orderId: ID!, $userId: String!) {
    deselectOrder(orderId: $orderId, userId: $userId) {
      _id
      description
      date
      isSelected
      selectedBy
      updatedAt
    }
  }
`;

export const REMOVE_ORDER = gql`
  mutation RemoveOrder($id: ID!) {
    removeOrder(id: $id)
  }
`;

// Subscriptions
export const ORDER_CHANGES_SUBSCRIPTION = gql`
  subscription OrderChanges {
    orderChanges {
      _id
      description
      date
      isSelected
      selectedBy
      createdAt
      updatedAt
    }
  }
`;

export const ORDER_SELECTED_SUBSCRIPTION = gql`
  subscription OrderSelected {
    orderSelected {
      _id
      description
      date
      isSelected
      selectedBy
      updatedAt
    }
  }
`;

export const ORDER_DESELECTED_SUBSCRIPTION = gql`
  subscription OrderDeselected {
    orderDeselected {
      _id
      description
      date
      isSelected
      selectedBy
      updatedAt
    }
  }
`;

export const ORDER_CREATED_SUBSCRIPTION = gql`
  subscription OrderCreated {
    orderCreated {
      _id
      description
      date
      isSelected
      selectedBy
      createdAt
      updatedAt
    }
  }
`;

